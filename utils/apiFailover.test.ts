import { describe, expect, it, vi, beforeEach } from 'vitest';
import { withApiFailover, failoverCandidates, asLlmRequest } from './apiFailover';
import type { ApiPreset } from '../types';

const presets: ApiPreset[] = [
    { id: 'a', name: 'A', group: '主力', config: { baseUrl: 'https://a.example/v1', apiKey: 'ka', model: 'm-a' } as any },
    { id: 'a2', name: 'A2', group: '主力', config: { baseUrl: 'https://a2.example/v1', apiKey: 'ka2', model: 'm-a2' } as any },
    { id: 'b', name: 'B', group: '备用', config: { baseUrl: 'https://b.example/v1', apiKey: 'kb', model: 'm-b' } as any },
];
const init = (): RequestInit => ({ method: 'POST', headers: { Authorization: 'Bearer ka', 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'm-a', messages: [{ role: 'user', content: 'hi' }] }) });

beforeEach(() => { vi.useRealTimers(); (globalThis as any).localStorage = { getItem: () => JSON.stringify({ enabled: true, retries: 5 }), setItem: () => {} }; });

describe('API 自动重试与换组', () => {
    it('同一个 API 先重试 5 次，再换到另一个分组', async () => {
        vi.useFakeTimers();
        const calls: string[] = [];
        const inner = vi.fn(async (url: any, i: any) => {
            calls.push(`${url}|${JSON.parse(i.body).model}|${new Headers(i.headers).get('authorization')}`);
            return url.startsWith('https://b.example') ? new Response('{"ok":1}', { status: 200 }) : new Response('err', { status: 503 });
        });
        const f = withApiFailover(inner as any, { getPresets: () => presets });
        const p = f('https://a.example/v1/chat/completions', init());
        await vi.runAllTimersAsync();
        const res = await p;
        expect(res.status).toBe(200);
        expect(calls.filter(c => c.startsWith('https://a.example'))).toHaveLength(6);
        expect(calls.some(c => c.startsWith('https://a2.example'))).toBe(false); // 同组不换
        expect(calls.at(-1)).toBe('https://b.example/v1/chat/completions|m-b|Bearer kb');
    });

    it('成功就不重试，非对话请求不管', async () => {
        const inner = vi.fn(async () => new Response('{}', { status: 200 }));
        const f = withApiFailover(inner as any, { getPresets: () => presets });
        await f('https://a.example/v1/chat/completions', init());
        await f('https://a.example/v1/models');
        expect(inner).toHaveBeenCalledTimes(2);
        expect(asLlmRequest('https://a.example/v1/models', { method: 'GET' })).toBeNull();
    });

    it('401 不在同一个上重试，直接换组', async () => {
        const inner = vi.fn(async (url: any) => new Response('', { status: url.startsWith('https://a.example') ? 401 : 200 }));
        const f = withApiFailover(inner as any, { getPresets: () => presets });
        const res = await f('https://a.example/v1/chat/completions', init());
        expect(res.status).toBe(200);
        expect(inner).toHaveBeenCalledTimes(2);
    });

    it('没有别的分组时才换同组的', () => {
        const req = asLlmRequest('https://a.example/v1/chat/completions', init())!;
        expect(failoverCandidates(presets[0], req, presets.slice(0, 2)).map(p => p.id)).toEqual(['a2']);
    });
});
