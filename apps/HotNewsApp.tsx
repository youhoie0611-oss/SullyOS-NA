import React, { useState, useEffect, useCallback } from 'react';
import { useOS } from '../context/OSContext';
import BackButton from '../components/os/BackButton';
import { ArrowClockwise, WarningCircle, At, Heart, ChatCircle, Repeat, PaperPlaneTilt } from '@phosphor-icons/react';
import { DB } from '../utils/db';
import { RealtimeContextManager } from '../utils/realtimeContext';
import { resolveHotNewsPlatforms } from '../utils/realtimeWorldCore';
import { trackEvent } from '../utils/analytics';
import { IS_IOS_PACKAGE } from '../utils/iosPackage';
import type { HotNewsSnapshot, HotNewsItem } from '../types';

const SLOT_WINDOW = ['00:00–04:00', '04:00–08:00', '08:00–12:00', '12:00–16:00', '16:00–20:00', '20:00–24:00'];

const HotNewsApp: React.FC = () => {
    const { closeApp, realtimeConfig, addToast } = useOS();
    const [snapshot, setSnapshot] = useState<HotNewsSnapshot | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            await RealtimeContextManager.getSlottedHotNews(realtimeConfig);
            const { id } = RealtimeContextManager.getHotNewsSlot();
            let snap = await DB.getHotNewsSnapshot(id);
            if (!snap) snap = await DB.getLatestHotNewsSnapshot();
            setSnapshot(snap);
            if (!snap) setError(IS_IOS_PACKAGE ? '暂时拉不到热点，可能是网络问题，请稍后再试。' : '暂时拉不到热点（可能是网络 / 浏览器 CORS 限制）。换到安卓端、或稍后再试。');
        } catch (e: any) {
            setError(e?.message || '加载失败');
        } finally {
            setLoading(false);
        }
    }, [realtimeConfig]);

    // 手动刷新：无视时段去重，强制重拉当前时段
    const forceRefresh = useCallback(async () => {
        setLoading(true);
        setError(null);
        trackEvent('手动刷新热点日报');
        try {
            const { id, date, slot, label } = RealtimeContextManager.getHotNewsSlot();
            const platforms = resolveHotNewsPlatforms(realtimeConfig.newsPlatforms);
            const items = await RealtimeContextManager.fetchHotNews(platforms);
            if (items.length > 0) {
                const fresh: HotNewsSnapshot = { id, date, slot, slotLabel: label, items, platforms, fetchedAt: Date.now() };
                await DB.saveHotNewsSnapshot(fresh);
                setSnapshot(fresh);
                addToast(`已刷新 · ${label} ${items.length} 条`, 'success');
            } else {
                const latest = await DB.getLatestHotNewsSnapshot();
                setSnapshot(latest);
                addToast('刷新失败，沿用上次结果', 'error');
            }
        } catch (e: any) {
            setError(e?.message || '刷新失败');
        } finally {
            setLoading(false);
        }
    }, [realtimeConfig, addToast]);

    useEffect(() => { load(); }, [load]);

    // 按平台分组
    const grouped: { source: string; items: HotNewsItem[] }[] = [];
    if (snapshot) {
        const map = new Map<string, HotNewsItem[]>();
        for (const it of snapshot.items) {
            const key = it.source || '热点';
            if (!map.has(key)) map.set(key, []);
            map.get(key)!.push(it);
        }
        for (const [source, items] of map) grouped.push({ source, items });
    }

    const fetchedTime = snapshot
        ? new Date(snapshot.fetchedAt).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
        : '';
    // 自用二改：改成 Threads 那种动态流的样子。来源分页，「全部」把各来源交错排。
    const [tab, setTab] = useState<string>('all');
    const shown: HotNewsItem[] = tab === 'all'
        ? (() => { const out: HotNewsItem[] = []; const max = Math.max(0, ...grouped.map(g => g.items.length)); for (let i = 0; i < max; i++) for (const g of grouped) if (g.items[i]) out.push(g.items[i]); return out; })()
        : grouped.find(g => g.source === tab)?.items || [];
    const ago = snapshot ? Math.max(1, Math.round((Date.now() - snapshot.fetchedAt) / 3600000)) : 0;

    return (
        <div className="h-full w-full bg-white flex flex-col text-neutral-900">
            <div className="bg-white/95 backdrop-blur shrink-0 sticky top-0 z-10 border-b border-neutral-200" style={{ paddingTop: 'var(--chrome-top)' }}>
                <div className="flex items-center px-3 py-2.5 gap-2">
                    <BackButton onClick={closeApp} className="text-neutral-800" />
                    <div className="flex-1 flex justify-center"><At size={28} weight="bold" /></div>
                    <button onClick={forceRefresh} disabled={loading} aria-label="刷新"
                        className="p-2 rounded-full active:bg-black/5 active:scale-90 transition-transform disabled:opacity-40">
                        <ArrowClockwise size={20} weight="bold" className={loading ? 'animate-spin' : ''} />
                    </button>
                </div>
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar px-3 pb-2.5">
                    {[{ source: 'all' }, ...grouped].map(g => (
                        <button key={g.source} onClick={() => setTab(g.source)}
                            className={`shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-semibold border transition ${tab === g.source ? 'bg-neutral-900 text-white border-neutral-900' : 'bg-white text-neutral-600 border-neutral-300'}`}>
                            {g.source === 'all' ? '为你推荐' : g.source}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
                {!realtimeConfig.newsEnabled && (
                    <div className="mx-3 mt-3 rounded-xl bg-neutral-100 px-3 py-2.5 text-[12px] text-neutral-600 flex gap-2">
                        <WarningCircle size={16} weight="fill" className="shrink-0 mt-0.5" />
                        <span>角色现在还看不到这些。去「设置 → 实时感知 → 新闻热点」打开后，角色聊天时就会像自己刷过 Threads 一样知道这些事。</span>
                    </div>
                )}
                {loading && !snapshot && <div className="text-center text-neutral-400 py-16 text-sm">正在加载…</div>}
                {error && !snapshot && (
                    <div className="text-center text-neutral-500 py-12 px-6 text-sm leading-relaxed">
                        <WarningCircle size={32} weight="thin" className="mx-auto mb-3 text-neutral-400" />
                        {error}
                    </div>
                )}
                {snapshot && shown.map((it, i) => {
                    const src = it.source || '热点';
                    return (
                        <article key={`${src}-${i}`} className="flex gap-3 px-4 py-3.5 border-b border-neutral-100">
                            <div className="w-9 h-9 rounded-full bg-neutral-900 text-white flex items-center justify-center text-[13px] font-bold shrink-0">{src.replace(/^韩国|^韩文/, '')[0] || src[0]}</div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1.5 text-[14px]">
                                    <span className="font-semibold truncate">{src}</span>
                                    <span className="text-neutral-400 shrink-0">{ago}小时</span>
                                </div>
                                <p className="text-[15px] leading-snug mt-0.5 break-words">{it.title}</p>
                                {it.desc && it.desc !== it.title && <p className="text-[13px] text-neutral-500 leading-snug mt-1 break-words">{it.desc}</p>}
                                <div className="flex items-center gap-5 mt-2 text-neutral-500">
                                    <Heart size={19} /><ChatCircle size={19} /><Repeat size={19} />
                                    {it.url && (
                                        <a href={it.url} target="_blank" rel="noreferrer" aria-label="打开原文" className="active:text-neutral-900"><PaperPlaneTilt size={19} /></a>
                                    )}
                                </div>
                            </div>
                        </article>
                    );
                })}
                {snapshot && (
                    <p className="text-center text-[11px] text-neutral-400 mt-6 px-6 leading-relaxed">
                        {snapshot.date} {snapshot.slotLabel}（{SLOT_WINDOW[snapshot.slot] || ''}）· 更新于 {fetchedTime}<br />
                        角色会把这些当成自己在 Threads 上刷到的话题，不一定每条都主动提。
                    </p>
                )}
            </div>
        </div>
    );
};

export default HotNewsApp;
