// 自用二改：韩国热点来源。原作 SullyOS（qegj567-cloud/SullyOS）的热点只接中文热榜，
// 这里补上韩国的新闻和热搜，给「角色住在韩国」的玩法用。
//
// 浏览器直连 Google 的 RSS 会被 CORS 拦，所以经 rss2json（免鉴权、带 CORS）转成 JSON；
// 韩文维基的「最多人读」走 Wikimedia 官方接口，本身带 CORS。
// 前端和 amsg worker（云端主动消息）共用这份，只用 fetch，不碰 DOM。

export interface KoreanNewsItem {
    title: string;
    source: string;
    url?: string;
    desc?: string;
}

const RSS2JSON = 'https://api.rss2json.com/v1/api.json?rss_url=';
const GNEWS_KR = 'hl=ko&gl=KR&ceid=KR:ko';

const RSS_FEEDS: Record<string, string> = {
    kr_news: `https://news.google.com/rss?${GNEWS_KR}`,
    kr_trends: 'https://trends.google.com/trending/rss?geo=KR',
    kr_ent: `https://news.google.com/rss/headlines/section/topic/ENTERTAINMENT?${GNEWS_KR}`,
    kr_sports: `https://news.google.com/rss/headlines/section/topic/SPORTS?${GNEWS_KR}`,
};

export const KOREAN_HOTNEWS_LABELS: Record<string, string> = {
    kr_news: '韩国新闻',
    kr_trends: '韩国热搜',
    kr_ent: '韩国娱乐',
    kr_sports: '韩国体育',
    kr_wiki: '韩文维基热门',
};

export const KOREAN_HOTNEWS_PLATFORMS = Object.keys(KOREAN_HOTNEWS_LABELS);

export const isKoreanHotNewsPlatform = (key: string): boolean =>
    Object.prototype.hasOwnProperty.call(KOREAN_HOTNEWS_LABELS, key);

/** 网上来的标题只当资料：去掉像在下指令的句子、截短，免得被人用新闻标题「指挥」角色。 */
export const sanitizeWebText = (s: string, max = 160): string =>
    s.replace(/(ignore|disregard)\s+(all\s+)?(previous|above)[^.。!！]*[.。!！]?/gi, '')
        .replace(/(system|assistant|user)\s*[:：]/gi, '')
        .replace(/(忽略|无视)(以上|之前|前面)(的)?(所有)?(指令|设定|规则|内容)[^。！]*[。！]?/g, '')
        .replace(/[<>{}\[\]`]/g, '')
        .trim().slice(0, max);

const stripHtml = (s: unknown): string =>
    typeof s === 'string'
        ? s.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
            .replace(/\s+/g, ' ').trim()
        : '';

/** Google 新闻标题末尾带「 - 媒体名」，拆出来放进简介，标题读起来更像热搜。 */
const splitPublisher = (title: string): { title: string; publisher?: string } => {
    const m = title.match(/^(.*\S)\s+-\s+([^-]{1,40})$/);
    return m ? { title: m[1], publisher: m[2].trim() } : { title };
};

const fetchRssFeed = async (key: string, limit: number): Promise<KoreanNewsItem[]> => {
    const label = KOREAN_HOTNEWS_LABELS[key];
    const res = await fetch(`${RSS2JSON}${encodeURIComponent(RSS_FEEDS[key])}`, {
        headers: { Accept: 'application/json' }, __sullyHandlesFailure: true,
    } as RequestInit);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: any = await res.json();
    if (data?.status !== 'ok' || !Array.isArray(data.items)) throw new Error(data?.message || 'bad feed');
    const seen = new Set<string>();
    const out: KoreanNewsItem[] = [];
    for (const it of data.items) {
        const raw = stripHtml(it?.title);
        if (!raw) continue;
        const { title, publisher } = key === 'kr_trends' ? { title: raw, publisher: undefined } : splitPublisher(raw);
        if (seen.has(title)) continue;
        seen.add(title);
        const body = stripHtml(it?.description);
        // Google 新闻的 description 只是标题加媒体名，跟标题重复的就不要了
        const desc = body && !body.startsWith(title) && body !== raw ? body.slice(0, 160) : undefined;
        const safeTitle = sanitizeWebText(title, 120);
        if (!safeTitle) continue;
        out.push({
            title: safeTitle,
            source: label,
            url: typeof it?.link === 'string' ? it.link : undefined,
            desc: desc ? sanitizeWebText(desc) : (publisher ? `来源：${sanitizeWebText(publisher, 40)}` : undefined),
        });
        if (out.length >= limit) break;
    }
    return out;
};

/** 韩文维基「昨天最多人读」：大致就是韩国人昨天在关心什么（剧、艺人、新闻人物）。 */
const fetchKoWikiMostRead = async (limit: number, now = new Date()): Promise<KoreanNewsItem[]> => {
    const label = KOREAN_HOTNEWS_LABELS.kr_wiki;
    // 当天的榜要等一天结束才出，取前一天（UTC）
    const d = new Date(now.getTime() - 24 * 3600 * 1000);
    const path = `${d.getUTCFullYear()}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${String(d.getUTCDate()).padStart(2, '0')}`;
    const res = await fetch(`https://api.wikimedia.org/feed/v1/wikipedia/ko/featured/${path}`, {
        headers: { Accept: 'application/json' }, __sullyHandlesFailure: true,
    } as RequestInit);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: any = await res.json();
    const articles: any[] = Array.isArray(data?.mostread?.articles) ? data.mostread.articles : [];
    return articles
        .filter(a => a && typeof a.normalizedtitle === 'string' && !a.normalizedtitle.includes(':') && a.type !== 'disambiguation')
        .slice(0, limit)
        .map(a => ({
            title: a.normalizedtitle,
            source: label,
            url: a.content_urls?.desktop?.page,
            desc: stripHtml(a.description || a.extract).slice(0, 160) || undefined,
        }));
};

/** 拉一个韩国来源。失败返回空数组，和中文热榜一样由上层回落。 */
export const fetchKoreanHotNews = async (key: string, limit: number): Promise<KoreanNewsItem[]> => {
    const label = KOREAN_HOTNEWS_LABELS[key] || key;
    try {
        const items = key === 'kr_wiki' ? await fetchKoWikiMostRead(limit) : await fetchRssFeed(key, limit);
        console.log(`[hot_news] ${label}(${key}) ✓ 取 ${items.length} 条`);
        return items;
    } catch (e: any) {
        console.warn(`[hot_news] ${label}(${key}) ✗ 拉取失败:`, e?.message || e);
        return [];
    }
};
