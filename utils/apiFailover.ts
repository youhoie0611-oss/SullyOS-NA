// 自用二改：API 出错先自己重试，连续失败就自动换到别的分组的预设。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
//
// 包在全站 fetch 最外层，只管「对话生成」请求（/chat/completions 或 Anthropic /messages，带 model + messages 的 POST）：
//   1. 同一个 API 出错（网络断、超时、HTTP 非 2xx）→ 隔一下再发，最多重试 RETRIES 次；
//   2. 还是不行 → 找出这个 API 属于哪个预设，换到「另一个分组」里同类型的预设再试（同样最多重试 RETRIES 次），
//      别的分组都试完了才把最后的错误交还给原来的调用方。
// 注意：原版刻意不重试对话请求（超时不代表对面没在生成，重试可能重复计费）。这是自用版按需求改的行为，
// 在「设置 → API」里有开关（关掉就完全回到原版行为）。
import type { ApiPreset } from '../types';

export const API_FAILOVER_RETRIES = 5;
const SETTINGS_KEY = 'sully_mod_api_failover_v1';

export interface ApiFailoverSettings { enabled: boolean; retries: number }
export const readApiFailoverSettings = (): ApiFailoverSettings => {
    try {
        const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
        return { enabled: raw?.enabled !== false, retries: Math.max(0, Math.min(10, Number(raw?.retries ?? API_FAILOVER_RETRIES) || 0)) };
    } catch { return { enabled: true, retries: API_FAILOVER_RETRIES }; }
};
export const writeApiFailoverSettings = (s: ApiFailoverSettings) => {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch { /* ignore */ }
};

const trimBase = (u: string) => (u || '').trim().replace(/\/+$/, '');
const keyOf = (headers: Headers) => headers.get('authorization')?.replace(/^Bearer\s+/i, '') || headers.get('x-api-key') || '';

export interface ParsedLlmRequest { url: string; body: any; headers: Headers }

/** 是不是一次对话生成请求。 */
export function asLlmRequest(resource: RequestInfo | URL, init?: RequestInit): ParsedLlmRequest | null {
    if (resource instanceof Request) return null; // Request 对象的 body 只能读一次，交给原逻辑
    const url = typeof resource === 'string' ? resource : resource.href;
    if ((init?.method || 'GET').toUpperCase() !== 'POST') return null;
    if (!/\/chat\/completions\/?$|\/messages\/?$/.test(url.split('?')[0])) return null;
    if (typeof init?.body !== 'string') return null;
    let body: any;
    try { body = JSON.parse(init.body); } catch { return null; }
    if (typeof body?.model !== 'string' || !Array.isArray(body.messages)) return null;
    return { url, body, headers: new Headers(init.headers) };
}

/** 这个请求用的是哪个预设（按地址 + 密钥认）。 */
export function findPresetFor(req: ParsedLlmRequest, presets: ApiPreset[]): ApiPreset | undefined {
    const key = keyOf(req.headers);
    return presets.find(p => p.config?.baseUrl && req.url.startsWith(trimBase(p.config.baseUrl)) && (p.config.apiKey || '') === key)
        || presets.find(p => p.config?.baseUrl && req.url.startsWith(trimBase(p.config.baseUrl)));
}

/** 出错后依次要换去的预设：别的分组、同类型接口、填好了地址和模型的。同一分组的跳过（用户说的是「换到另一个分组」）。 */
export function failoverCandidates(current: ApiPreset | undefined, req: ParsedLlmRequest, presets: ApiPreset[]): ApiPreset[] {
    const type = current?.config.apiType || 'openai';
    const group = current?.group || '';
    const usable = presets.filter(p => p.id !== current?.id && p.config?.baseUrl && p.config?.model && (p.config.apiType || 'openai') === type);
    const otherGroups = usable.filter(p => (p.group || '') !== group);
    // 没有分组可换时（例如全都没分组），退而求其次换同组的别的预设
    const list = otherGroups.length ? otherGroups : usable;
    // 同一个地址+密钥的不重复试
    const seen = new Set([`${trimBase(current?.config.baseUrl || '')}|${keyOf(req.headers)}`]);
    return list.filter(p => { const k = `${trimBase(p.config.baseUrl)}|${p.config.apiKey || ''}`; if (seen.has(k)) return false; seen.add(k); return true; });
}

/** 把请求改发到另一个预设：换地址前缀、密钥、模型，其余原样。 */
export function rewriteForPreset(req: ParsedLlmRequest, from: ApiPreset | undefined, to: ApiPreset, init: RequestInit): { url: string; init: RequestInit } {
    const fromBase = from ? trimBase(from.config.baseUrl) : '';
    const toBase = trimBase(to.config.baseUrl);
    const path = fromBase && req.url.startsWith(fromBase) ? req.url.slice(fromBase.length) : (req.url.match(/\/(chat\/completions|messages)\/?(\?.*)?$/)?.[0] || '/chat/completions');
    const headers = new Headers(req.headers);
    if (headers.has('x-api-key')) headers.set('x-api-key', to.config.apiKey || '');
    if (headers.has('authorization') || !headers.has('x-api-key')) headers.set('authorization', `Bearer ${to.config.apiKey || ''}`);
    return { url: `${toBase}${path}`, init: { ...init, headers, body: JSON.stringify({ ...req.body, model: to.config.model }) } };
}

const RETRY_STATUS = (s: number) => s === 408 || s === 425 || s === 429 || s >= 500;
const wait = (ms: number, signal?: AbortSignal | null) => new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => { clearTimeout(t); reject(signal.reason ?? new DOMException('aborted', 'AbortError')); }, { once: true });
});

export interface FailoverDeps {
    getPresets: () => ApiPreset[];
    onRetry?: (info: { attempt: number; of: number; presetName?: string; status?: number }) => void;
    onSwitch?: (info: { from?: string; to: string }) => void;
}

/** 包一层 fetch。返回的函数保留内层的标记（例如 __sullyAnthropic）。 */
export function withApiFailover(inner: typeof fetch, deps: FailoverDeps): typeof fetch {
    const wrapped = (async (resource: RequestInfo | URL, init?: RequestInit) => {
        const settings = readApiFailoverSettings();
        const req = settings.enabled ? asLlmRequest(resource, init) : null;
        if (!req) return inner(resource as any, init);
        const presets = deps.getPresets();
        const current = findPresetFor(req, presets);
        const signal = init?.signal;
        // 一个目标最多发 1 + retries 次；不行就换下一个目标
        const targets: { preset?: ApiPreset; url: string; init: RequestInit }[] = [
            { preset: current, url: req.url, init: init! },
            ...failoverCandidates(current, req, presets).map(p => ({ preset: p, ...rewriteForPreset(req, current, p, init!) })),
        ];
        let lastError: unknown = null;
        let lastResponse: Response | null = null;
        let retryAfterMs = 0;
        for (let t = 0; t < targets.length; t++) {
            const target = targets[t];
            if (t > 0) deps.onSwitch?.({ from: targets[t - 1].preset?.name, to: target.preset?.name || '备用 API' });
            for (let attempt = 0; attempt <= settings.retries; attempt++) {
                if (signal?.aborted) throw signal.reason ?? new DOMException('aborted', 'AbortError');
                try {
                    const res = await inner(target.url, target.init);
                    if (res.ok || !RETRY_STATUS(res.status) && res.status !== 401 && res.status !== 403 && res.status !== 404 && res.status !== 400) return res;
                    lastResponse = res; lastError = null;
                    // 401/403/404/400：同一个再试也是一样，直接换下一个
                    if (!RETRY_STATUS(res.status)) break;
                    if (attempt < settings.retries) {
                        // 限流时对方说要等多久就等多久（最多 15 秒），不然重试也是白打
                        const ra = res.headers.get('retry-after');
                        const sec = ra ? (Number(ra) || (Date.parse(ra) - Date.now()) / 1000) : 0;
                        retryAfterMs = Number.isFinite(sec) && sec > 0 ? Math.min(15_000, sec * 1000) : 0;
                        deps.onRetry?.({ attempt: attempt + 1, of: settings.retries, presetName: target.preset?.name, status: res.status });
                        try { await res.body?.cancel(); } catch { /* ignore */ }
                    }
                } catch (e: any) {
                    // 调用方自己取消的，不重试
                    if (signal?.aborted || e?.name === 'AbortError' && !/timeout/i.test(String(e?.message || ''))) throw e;
                    lastError = e; lastResponse = null;
                    if (attempt < settings.retries) deps.onRetry?.({ attempt: attempt + 1, of: settings.retries, presetName: target.preset?.name });
                }
                if (attempt < settings.retries) await wait(Math.max(retryAfterMs, Math.min(1000 * (attempt + 1), 4000)), signal);
                retryAfterMs = 0;
            }
        }
        if (lastResponse) return lastResponse;
        throw lastError;
    }) as typeof fetch;
    Object.assign(wrapped, inner);
    for (const k of Object.keys(inner as any)) (wrapped as any)[k] = (inner as any)[k];
    if ((inner as any).__sullyAnthropic) (wrapped as any).__sullyAnthropic = true;
    return wrapped;
}
