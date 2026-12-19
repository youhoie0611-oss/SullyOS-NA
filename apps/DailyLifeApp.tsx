// 自用二改：「日常」—— 取代「见面」。主角照日程过自己的生活，路上会碰到交际圈的人，你只能偷看。
// 原作 SullyOS（qegj567-cloud/SullyOS），非商用。生成逻辑见 utils/dailyLife.ts。
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { getSocialCircle } from '../utils/socialCircle';
import { ENERGY_LABEL, energyOf, getCharStateSync, loadCharStates, markStateItemDone, subscribeCharState } from '../utils/charState';
import { ArrowClockwise, Eye, Sparkle, BookmarkSimple, CalendarBlank } from '@phosphor-icons/react';
import { useOS } from '../context/OSContext';
import BackButton from '../components/os/BackButton';
import TokenImg from '../components/os/TokenImg';
import { useLocalBackHandler } from '../hooks/useLocalBackHandler';
import { DB } from '../utils/db';
import type { CharacterProfile, DailySchedule } from '../types';
import { getDailyScheduleForChar } from '../utils/dailySchedule';
import { isScheduleFeatureOn, requestDailySchedule, SCHEDULE_LANDED_EVENT, type ScheduleLandedEventDetail } from '../utils/scheduleGenerator';
import { getCurrentScheduleSlotIndex, getScheduleDateKey } from '../utils/scheduleTime';
import { generateDailyLifeScene } from '../utils/dailyLife';
import type { LifeEventDeps } from '../utils/lifeEvents';
import { CUSTOM_APP_DATA_CHANGED_EVENT, type CustomAppDataChange } from '../utils/customApps/writes';

/** 自用二改：近况 —— 还悬着的约定、在忙的事、身体状态（utils/charState.ts）。 */
const CharStateCard: React.FC<{ char: CharacterProfile }> = ({ char }) => {
    const [, force] = useState(0);
    useEffect(() => subscribeCharState(() => force(n => n + 1)), []);
    useEffect(() => { void loadCharStates(); }, []);
    const st = getCharStateSync(char.id);
    const promises = st.promises.filter(p => !p.done);
    const busy = st.busy.filter(b => !b.done);
    const energy = energyOf(st);
    if (!promises.length && !busy.length && energy === 'fine') return null;
    const item = (key: string, text: string, onDone: () => void) => (
        <li key={key} className="flex items-start gap-2 text-[13px] leading-snug">
            <span className="flex-1">{text}</span>
            <button onClick={onDone} className="shrink-0 text-[11px] text-stone-400 px-1.5 active:text-stone-700" aria-label="划掉">完成</button>
        </li>
    );
    return (
        <div className="rounded-2xl bg-white border border-stone-100 p-3.5 mb-4 space-y-2.5">
            <div className="flex items-center justify-between"><span className="text-[13px] font-bold">{char.name} 的近况</span>
                <span className={`text-[11px] px-2 py-0.5 rounded-full ${energy === 'fine' ? 'bg-emerald-50 text-emerald-700' : energy === 'tired' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>{ENERGY_LABEL[energy]}</span></div>
            {promises.length > 0 && <div><div className="text-[11px] text-stone-400 mb-1">还悬着的约定</div><ul className="space-y-1">{promises.map(p => item(p.id, `${p.with ? `和${p.with}：` : ''}${p.text}`, () => void markStateItemDone(char, 'promise', p.id)))}</ul></div>}
            {busy.length > 0 && <div><div className="text-[11px] text-stone-400 mb-1">最近在忙</div><ul className="space-y-1">{busy.map(b => item(b.id, b.text, () => void markStateItemDone(char, 'busy', b.id)))}</ul></div>}
        </div>
    );
};

const DailyLifeApp: React.FC = () => {
    const { closeApp, characters, activeCharacterId, userProfile, apiConfig, apiPresets, updateCharacter, addToast, worldbooks, updateWorldbook } = useOS();
    const [charId, setCharId] = useState<string>(() => activeCharacterId && characters.some(c => c.id === activeCharacterId) ? activeCharacterId : characters[0]?.id || '');
    const char = characters.find(c => c.id === charId) as CharacterProfile | undefined;
    const [schedule, setSchedule] = useState<DailySchedule | null>(null);
    const [loading, setLoading] = useState(false);
    const [openIdx, setOpenIdx] = useState<number | null>(null);
    const [busyIdx, setBusyIdx] = useState<number | null>(null);
    const [, setTick] = useState(0);

    useLocalBackHandler(() => { if (openIdx !== null) { setOpenIdx(null); return true; } return false; }, 70, openIdx !== null);
    useEffect(() => { const t = window.setInterval(() => setTick(n => n + 1), 60_000); return () => window.clearInterval(t); }, []);

    const load = useCallback(async () => {
        if (!char) { setSchedule(null); return; }
        setSchedule(await getDailyScheduleForChar(char).catch(() => null));
    }, [char?.id]);
    useEffect(() => { setOpenIdx(null); void load(); }, [load]);
    useEffect(() => {
        const onLanded = (e: Event) => {
            const d = (e as CustomEvent<ScheduleLandedEventDetail>).detail;
            if (d?.charId === charId) setSchedule(d.schedule);
        };
        window.addEventListener(SCHEDULE_LANDED_EVENT, onLanded);
        return () => window.removeEventListener(SCHEDULE_LANDED_EVENT, onLanded);
    }, [charId]);

    const today = char ? getScheduleDateKey(char) : '';
    const fresh = schedule && schedule.date === today ? schedule : null;
    const currentIdx = fresh && char ? getCurrentScheduleSlotIndex(fresh.slots, char) : -1;

    const makeSchedule = async (force = false) => {
        if (!char) return;
        if (!apiConfig.apiKey) { addToast('请先在设置里填 API', 'error'); return; }
        setLoading(true);
        try {
            const s = await requestDailySchedule(char, userProfile, apiConfig, force);
            if (s) setSchedule(s);
            else addToast('正在排今天的行程，好了会自己出现', 'info');
        } finally { setLoading(false); }
    };

    const enableSchedule = () => {
        if (!char) return;
        updateCharacter(char.id, { scheduleFeatureEnabled: true, scheduleStyle: char.scheduleStyle || 'lifestyle' });
        addToast(`已为 ${char.name} 开启日程`, 'success');
    };

    const peek = async (idx: number, force = false) => {
        if (!char || !fresh) return;
        setOpenIdx(idx);
        if (!force && fresh.slots[idx]?.theater?.lines.length) return;
        setBusyIdx(idx);
        try {
            const deps: LifeEventDeps = {
                worldbooks, updateWorldbook, updateCharacter,
                addWorldbookMounted: async (book, ownerId) => {
                    const changed = await DB.addWorldbookMounted(book, ownerId);
                    window.dispatchEvent(new CustomEvent<CustomAppDataChange>(CUSTOM_APP_DATA_CHANGED_EVENT, { detail: { kind: 'worldbook.added', book, characters: changed ? [changed] : [] } }));
                },
            };
            const { backgroundApi } = await import('../utils/modCost');
            const updated = await generateDailyLifeScene(char, userProfile, fresh, idx, backgroundApi(apiConfig, apiPresets), force, deps);
            if (updated) setSchedule(updated); else addToast('没偷看成功，检查一下 API 再试', 'error');
        } catch (e) {
            console.error(e);
            addToast('没偷看成功，稍后再试', 'error');
        } finally { setBusyIdx(null); }
    };

    /** 写进私聊记录：TA 自己记得这段经历，但不知道你看过。 */
    const rememberedRef = useRef(new Set<string>());
    const remember = async (idx: number) => {
        if (!char || !fresh) return;
        const slot = fresh.slots[idx];
        if (!slot?.theater?.lines.length) return;
        const key = `${char.id}|${fresh.date}|${slot.startTime}|${slot.theater.generatedAt}`;
        if (rememberedRef.current.has(key)) { addToast(`${char.name} 已经记得这段了`, 'info'); return; }
        rememberedRef.current.add(key);
        await DB.saveMessage({
            charId: char.id, role: 'user', type: 'theater_card',
            content: `${slot.startTime} · ${slot.activity}`,
            metadata: { theater: slot.theater, slotTime: slot.startTime, activity: slot.activity, emoji: slot.emoji, date: fresh.date, exposed: false },
        } as any);
        addToast(`${char.name} 会记得这段，但不知道你看过`, 'success');
    };

    const open = openIdx !== null && fresh ? fresh.slots[openIdx] : null;

    return (
        <div className="h-full w-full flex flex-col bg-[#fbf7f2] text-stone-800">
            <div className="shrink-0" style={{ paddingTop: 'var(--chrome-top)' }}>
                <div className="flex items-center gap-2 px-4 py-3">
                    <BackButton onClick={open ? () => setOpenIdx(null) : closeApp} className="text-stone-700" />
                    <h1 className="flex-1 text-[19px] font-bold truncate">{open ? `${open.startTime} · ${open.activity}` : '日常'}</h1>
                    {!open && fresh && (
                        <button aria-label="重排今天的行程" disabled={loading} onClick={() => makeSchedule(true)}
                            className="p-2 rounded-full active:bg-black/5 disabled:opacity-40"><ArrowClockwise size={20} weight="bold" className={loading ? 'animate-spin' : ''} /></button>
                    )}
                </div>
                {!open && (
                    <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pb-3">
                        {characters.filter(c => c.id === charId || !getSocialCircle().some(p => p.promotedCharId === c.id)).map(c => (
                            <button key={c.id} onClick={() => setCharId(c.id)}
                                className={`flex items-center gap-1.5 shrink-0 rounded-full pl-1 pr-3 py-1 border text-[13px] font-semibold transition ${c.id === charId ? 'bg-stone-800 text-white border-stone-800' : 'bg-white text-stone-600 border-stone-200'}`}>
                                <TokenImg value={c.avatar} alt="" className="w-6 h-6 rounded-full object-cover" />{c.name}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {open ? (
                <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-28">
                    {open.theater?.mood && <p className="text-[12px] text-amber-700 font-semibold mb-3">{open.theater.mood}</p>}
                    {busyIdx === openIdx && <p className="text-center text-stone-400 text-sm pt-20">正在偷看…</p>}
                    {busyIdx !== openIdx && open.theater?.lines.map((l, i) => (
                        <p key={i} className="text-[15px] leading-relaxed mb-3 flex gap-2">
                            {l.emotion && <span className="shrink-0">{l.emotion}</span>}<span>{l.text}</span>
                        </p>
                    ))}
                    {busyIdx !== openIdx && open.theater?.lines.length ? (
                        <div className="flex gap-2 mt-6">
                            {!open.theater.mood?.startsWith('和 ') && <button onClick={() => peek(openIdx!, true)} className="flex-1 py-3 rounded-2xl bg-white border border-stone-200 text-[13px] font-bold flex items-center justify-center gap-1.5 active:scale-[0.99]">
                                <ArrowClockwise size={15} weight="bold" /> 换一个版本
                            </button>}
                            <button onClick={() => remember(openIdx!)} className="flex-1 py-3 rounded-2xl bg-stone-800 text-white text-[13px] font-bold flex items-center justify-center gap-1.5 active:scale-[0.99]">
                                <BookmarkSimple size={15} weight="bold" /> 让 TA 记得这段
                            </button>
                        </div>
                    ) : null}
                </div>
            ) : (
                <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-28">
                    {!char && <p className="text-center text-stone-400 text-sm pt-20">先在神经链接里建一个角色</p>}
                    {char && !isScheduleFeatureOn(char) && (
                        <div className="text-center pt-16 px-6 space-y-3">
                            <CalendarBlank size={44} weight="light" className="mx-auto text-stone-400" />
                            <p className="text-[13px] text-stone-500 leading-relaxed">{char.name} 还没开启日程。开了以后 TA 每天会照自己的行程过日子，你可以在这里偷看。</p>
                            <button onClick={enableSchedule} className="px-5 py-2.5 rounded-full bg-stone-800 text-white text-[13px] font-bold">开启日程</button>
                        </div>
                    )}
                    {char && isScheduleFeatureOn(char) && !fresh && (
                        <div className="text-center pt-16 px-6 space-y-3">
                            <Sparkle size={40} weight="light" className="mx-auto text-stone-400" />
                            <p className="text-[13px] text-stone-500 leading-relaxed">{char.name} 今天的行程还没排好。</p>
                            <button disabled={loading} onClick={() => makeSchedule(false)} className="px-5 py-2.5 rounded-full bg-stone-800 text-white text-[13px] font-bold disabled:opacity-50">{loading ? '排行程中…' : '看看 TA 今天要做什么'}</button>
                        </div>
                    )}
                    {char && <CharStateCard char={char} />}
                    {char && fresh && (
                        <ol className="relative border-l-2 border-stone-200 ml-3 mt-2 space-y-4">
                            {fresh.slots.map((s, i) => {
                                const future = i > currentIdx;
                                const now = i === currentIdx;
                                const seen = !!s.theater?.lines.length;
                                return (
                                    <li key={`${s.startTime}-${i}`} className="pl-5 relative">
                                        <span className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 ${now ? 'bg-amber-400 border-amber-400' : future ? 'bg-white border-stone-300' : 'bg-stone-700 border-stone-700'}`} />
                                        <div className={`rounded-2xl p-3 border ${now ? 'bg-amber-50 border-amber-200' : 'bg-white border-stone-100'} ${future ? 'opacity-60' : ''}`}>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[12px] font-mono text-stone-400">{s.startTime}</span>
                                                <span className="text-[15px]">{s.emoji}</span>
                                                <span className="font-bold text-[14px] flex-1 truncate">{s.activity}</span>
                                                {now && <span className="text-[11px] font-bold text-amber-600">现在</span>}
                                            </div>
                                            {(s.location || s.description) && <p className="text-[12.5px] text-stone-500 mt-1 leading-snug">{[s.location, s.description].filter(Boolean).join(' · ')}</p>}
                                            {!future && !s.contractSourceId && (
                                                <button onClick={() => peek(i)} disabled={busyIdx !== null}
                                                    className="mt-2 px-3 py-1.5 rounded-full bg-stone-800 text-white text-[12px] font-bold flex items-center gap-1 active:scale-95 disabled:opacity-50">
                                                    <Eye size={13} weight="bold" /> {seen ? '再看一次' : '偷看这段'}
                                                </button>
                                            )}
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>
                    )}
                </div>
            )}
        </div>
    );
};

export default DailyLifeApp;
