import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchKoreanHotNews } from './koreanHotNews';
import { DEFAULT_HOTNEWS_PLATFORMS, LEGACY_DEFAULT_HOTNEWS_PLATFORMS, fetchHotNews, resolveHotNewsPlatforms } from './realtimeWorldCore';

afterEach(() => { vi.unstubAllGlobals(); });

describe('韩国热点来源', () => {
    it('Google 新闻经 rss2json 读取，拆出媒体名', async () => {
        const fetchMock = vi.fn(async () => new Response(JSON.stringify({
            status: 'ok',
            items: [
                { title: '서울 첫눈 내려 - 연합뉴스', link: 'https://n.example/1', description: '<a>서울 첫눈 내려</a> 연합뉴스' },
                { title: '서울 첫눈 내려 - KBS', link: 'https://n.example/2' },
            ],
        })));
        vi.stubGlobal('fetch', fetchMock);
        const items = await fetchKoreanHotNews('kr_news', 10);
        expect(String((fetchMock.mock.calls[0] as unknown[])[0])).toContain('api.rss2json.com');
        expect(items).toEqual([{ title: '서울 첫눈 내려', source: '韩国新闻', url: 'https://n.example/1', desc: '来源：연합뉴스' }]);
    });

    it('韩文维基去掉特殊页面', async () => {
        vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ mostread: { articles: [
            { normalizedtitle: '특수:검색' },
            { normalizedtitle: '뉴진스', description: '대한민국의 걸 그룹', content_urls: { desktop: { page: 'https://ko.wikipedia.org/wiki/뉴진스' } } },
        ] } }))));
        expect(await fetchKoreanHotNews('kr_wiki', 10)).toEqual([
            { title: '뉴진스', source: '韩文维基热门', url: 'https://ko.wikipedia.org/wiki/뉴진스', desc: '대한민국의 걸 그룹' },
        ]);
    });

    it('拉失败返回空数组', async () => {
        vi.stubGlobal('fetch', vi.fn(async () => new Response('x', { status: 500 })));
        expect(await fetchKoreanHotNews('kr_trends', 10)).toEqual([]);
    });

    it('原版默认的中文平台换成韩国默认，自己选过的保留', () => {
        expect(resolveHotNewsPlatforms(LEGACY_DEFAULT_HOTNEWS_PLATFORMS)).toEqual(DEFAULT_HOTNEWS_PLATFORMS);
        expect(resolveHotNewsPlatforms(['weibo', 'kr_news'])).toEqual(['weibo', 'kr_news']);
    });

    it('fetchHotNews 把韩国来源交给韩国取数', async () => {
        vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ status: 'ok', items: [{ title: '오늘 날씨' }] }))));
        expect(await fetchHotNews(['kr_trends'])).toEqual([{ title: '오늘 날씨', source: '韩国热搜', url: undefined, desc: undefined }]);
    });
});
