// 自用二改：查手机 ·「朋友群」。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
// 机主和朋友们的群聊，用户不在群里，只能偷看。逻辑见 utils/friendGroupChat.ts。
import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { CaretLeft, ChatsCircle, Plus, Trash, PencilSimple, ArrowsClockwise, Check } from '@phosphor-icons/react';
import type { CharacterProfile, FriendGroup, UserProfile } from '../../types';
import TokenImg from '../os/TokenImg';
import { useLocalBackHandler } from '../../hooks/useLocalBackHandler';
import { circleOf, getSocialCircle, loadSocialCircle, subscribeSocialCircle } from '../../utils/socialCircle';
import { appendFriendGroupLines, friendGroupMembers, runFriendGroupChat, type FriendGroupApi } from '../../utils/friendGroupChat';

const ACCENT = '#5eead4';

interface Props {
    host: CharacterProfile;
    characters: CharacterProfile[];
    user: UserProfile;
    api: FriendGroupApi;
    updateCharacter: (id: string, updater: (cur: CharacterProfile) => Partial<CharacterProfile>) => void;
    addToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
    askConfirm: (opts: { title: string; desc?: string; confirmLabel?: string; danger?: boolean; onConfirm: () => void }) => void;
    onBack: () => void;
}

interface Draft {
    id?: string;
    name: string;
    memberCharIds: string[];
    extraText: string;
    note: string;
}

const emptyDraft = (): Draft => ({ name: '', memberCharIds: [], extraText: '', note: '' });

const Shell: React.FC<{ title: string; sub?: string; onBack: () => void; right?: React.ReactNode; children: React.ReactNode }> = ({ title, sub, onBack, right, children }) => (
    <div className="absolute inset-0 w-full h-full flex flex-col z-[60] overflow-hidden text-white"
        style={{ background: 'radial-gradient(140% 90% at 50% 0%, #15171d 0%, #0a0b0f 70%)' }}>
        <div className="shrink-0" data-statusbar-tone="light" style={{ height: 'calc(var(--chrome-top) + 0.5rem)' }} />
        <div className="h-14 flex items-center justify-between px-4 shrink-0">
            <button onClick={onBack} aria-label="返回" className="w-9 h-9 -ml-1 rounded-full flex items-center justify-center text-white/80 bg-white/[0.05] border border-white/[0.08] active:scale-90 transition">
                <CaretLeft size={18} weight="bold" />
            </button>
            <div className="flex-1 text-center px-2 min-w-0">
                <div className="text-[15px] font-semibold text-white tracking-wide truncate">{title}</div>
                {sub && <div className="text-[10px] tracking-[0.2em] mt-0.5 truncate" style={{ color: ACCENT }}>{sub}</div>}
            </div>
            <div className="w-9 flex justify-end">{right}</div>
        </div>
        {children}
    </div>
);

const FriendGroupsApp: React.FC<Props> = ({ host, characters, user, api, updateCharacter, addToast, askConfirm, onBack }) => {
    const groups = host.phoneState?.friendGroups || [];
    const [openId, setOpenId] = useState<string | null>(null);
    const [draft, setDraft] = useState<Draft | null>(null);
    const [busy, setBusy] = useState(false);
    const endRef = useRef<HTMLDivElement>(null);
    const open = groups.find(g => g.id === openId) || null;
    const others = useMemo(() => characters.filter(c => c.id !== host.id), [characters, host.id]);
    const allCircle = useSyncExternalStore(subscribeSocialCircle, getSocialCircle, getSocialCircle);
    const circle = useMemo(() => circleOf(host.id, allCircle).filter(p => !p.promotedCharId || !characters.some(c => c.id === p.promotedCharId)), [allCircle, host.id, characters]);
    useEffect(() => { void loadSocialCircle(); }, []);

    useLocalBackHandler(() => {
        if (draft) { setDraft(null); return true; }
        if (openId) { setOpenId(null); return true; }
        onBack();
        return true;
    }, 70);

    useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }); }, [openId, open?.lines.length]);

    const saveGroups = (fn: (list: FriendGroup[]) => FriendGroup[]) => {
        updateCharacter(host.id, cur => ({
            phoneState: { ...(cur.phoneState || { records: [] }), friendGroups: fn(cur.phoneState?.friendGroups || []) },
        }));
    };

    const submitDraft = () => {
        if (!draft) return;
        const name = draft.name.trim();
        const extraMembers = draft.extraText.split(/[,，、\n]/).map(s => s.trim()).filter(Boolean).slice(0, 12);
        if (!name) { addToast('给群取个名字吧', 'error'); return; }
        if (draft.memberCharIds.length + extraMembers.length === 0) { addToast('至少选一位朋友', 'error'); return; }
        const now = Date.now();
        if (draft.id) {
            saveGroups(list => list.map(g => g.id === draft.id ? { ...g, name, memberCharIds: draft.memberCharIds, extraMembers, note: draft.note.trim() || undefined, updatedAt: now } : g));
        } else {
            const g: FriendGroup = { id: `fg-${now}-${Math.random().toString(36).slice(2, 8)}`, name, memberCharIds: draft.memberCharIds, extraMembers, note: draft.note.trim() || undefined, lines: [], createdAt: now, updatedAt: now };
            saveGroups(list => [...list, g]);
            setOpenId(g.id);
        }
        setDraft(null);
    };

    const peek = async (g: FriendGroup) => {
        if (!api.apiKey || !api.baseUrl) { addToast('请先配置 API', 'error'); return; }
        setBusy(true);
        try {
            const lines = await runFriendGroupChat({ host, user, characters, group: g, api });
            if (lines.length === 0) { addToast('群里暂时没人说话…', 'error'); return; }
            saveGroups(list => list.map(x => x.id === g.id ? appendFriendGroupLines(x, lines) : x));
        } catch (e) {
            console.error(e);
            addToast('群聊生成失败', 'error');
        } finally {
            setBusy(false);
        }
    };

    const avatarOf = (name: string): string | undefined => {
        if (name === host.name) return host.avatar;
        return characters.find(c => c.name === name)?.avatar || circle.find(p => p.name === name)?.avatar;
    };

    // ── 建群 / 改群 ──
    if (draft) {
        return (
            <Shell title={draft.id ? '编辑群' : '新建群'} onBack={() => setDraft(null)}>
                <div className="flex-1 overflow-y-auto px-4 pb-10 space-y-4 no-scrollbar">
                    <label className="block">
                        <span className="text-[12px] text-white/60">群名</span>
                        <input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} maxLength={30}
                            placeholder="例如：高中同学群"
                            className="mt-1.5 w-full rounded-xl bg-white/[0.06] border border-white/[0.1] px-3 py-2.5 text-[14px] text-white placeholder:text-white/30 outline-none [color-scheme:dark]" />
                    </label>
                    <div>
                        <span className="text-[12px] text-white/60">神经链接里的朋友</span>
                        {others.length === 0 && <p className="text-[11.5px] text-white/40 mt-1.5">神经链接里还没有其他角色。可以先在下面写名字，或去神经链接建角色。</p>}
                        <div className="mt-1.5 grid grid-cols-2 gap-2">
                            {others.map(c => {
                                const on = draft.memberCharIds.includes(c.id);
                                return (
                                    <button key={c.id} type="button"
                                        onClick={() => setDraft({ ...draft, memberCharIds: on ? draft.memberCharIds.filter(id => id !== c.id) : [...draft.memberCharIds, c.id] })}
                                        className={`flex items-center gap-2 rounded-xl px-2.5 py-2 border text-left active:scale-[0.98] transition ${on ? 'border-teal-300/60 bg-teal-300/10' : 'border-white/[0.08] bg-white/[0.03]'}`}>
                                        <TokenImg value={c.avatar} alt="" className="w-8 h-8 rounded-lg object-cover shrink-0" />
                                        <span className="text-[13px] truncate flex-1">{c.name}</span>
                                        {on && <Check size={14} weight="bold" style={{ color: ACCENT }} />}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    {circle.length > 0 && (
                        <div>
                            <span className="text-[12px] text-white/60">交际圈里的人</span>
                            <div className="mt-1.5 flex flex-wrap gap-2">
                                {circle.map(p => {
                                    const names = draft.extraText.split(/[,，、\n]/).map(s => s.trim()).filter(Boolean);
                                    const on = names.includes(p.name);
                                    return (
                                        <button key={p.id} type="button"
                                            onClick={() => setDraft({ ...draft, extraText: (on ? names.filter(n => n !== p.name) : [...names, p.name]).join(', ') })}
                                            className={`flex items-center gap-1.5 rounded-full pl-1 pr-3 py-1 border text-[12.5px] transition ${on ? 'border-teal-300/60 bg-teal-300/10 text-white' : 'border-white/[0.08] bg-white/[0.03] text-white/70'}`}>
                                            {p.avatar ? <TokenImg value={p.avatar} alt="" className="w-6 h-6 rounded-full object-cover" /> : <span className="w-6 h-6 rounded-full flex items-center justify-center text-[11px]" style={{ background: `${ACCENT}30` }}>{p.name[0]}</span>}
                                            {p.name}
                                            {on && <Check size={12} weight="bold" style={{ color: ACCENT }} />}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                    <label className="block">
                        <span className="text-[12px] text-white/60">其他朋友（只写名字，用逗号隔开）</span>
                        <input value={draft.extraText} onChange={e => setDraft({ ...draft, extraText: e.target.value })}
                            placeholder="例如：민수, 지은"
                            className="mt-1.5 w-full rounded-xl bg-white/[0.06] border border-white/[0.1] px-3 py-2.5 text-[14px] text-white placeholder:text-white/30 outline-none [color-scheme:dark]" />
                    </label>
                    <label className="block">
                        <span className="text-[12px] text-white/60">群的背景（可不填）</span>
                        <textarea value={draft.note} onChange={e => setDraft({ ...draft, note: e.target.value })} rows={3} maxLength={300}
                            placeholder="例如：首尔大学同系的朋友，常约周末打篮球"
                            className="mt-1.5 w-full rounded-xl bg-white/[0.06] border border-white/[0.1] px-3 py-2.5 text-[13px] text-white placeholder:text-white/30 outline-none resize-none [color-scheme:dark]" />
                    </label>
                    <button onClick={submitDraft}
                        className="w-full py-3 rounded-2xl text-[14px] font-semibold text-[#0a0b0f] active:scale-[0.99] transition"
                        style={{ background: ACCENT }}>
                        {draft.id ? '保存' : '建群'}
                    </button>
                </div>
            </Shell>
        );
    }

    // ── 群聊内容 ──
    if (open) {
        const members = friendGroupMembers(open, host, characters);
        return (
            <Shell title={open.name} sub={`${members.length} 人 · ${user.name} 不在群里`} onBack={() => setOpenId(null)}
                right={
                    <button aria-label="编辑群" onClick={() => setDraft({ id: open.id, name: open.name, memberCharIds: open.memberCharIds, extraText: open.extraMembers.join(', '), note: open.note || '' })}
                        className="text-white/70 active:scale-90 transition"><PencilSimple size={18} weight="bold" /></button>
                }>
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5 no-scrollbar overscroll-contain min-h-0">
                    {open.lines.length === 0 && (
                        <div className="text-center text-white/40 text-[12px] pt-16">群里还很安静，点下面偷看他们在聊什么</div>
                    )}
                    {open.lines.map((l, i) => {
                        const isHost = l.speaker === host.name;
                        const av = avatarOf(l.speaker);
                        const showName = i === 0 || open.lines[i - 1].speaker !== l.speaker;
                        return (
                            <div key={i} className={`flex items-start gap-2 ${isHost ? 'justify-end' : 'justify-start'}`}>
                                {!isHost && (showName ? (av
                                    ? <TokenImg value={av} alt="" className="w-8 h-8 rounded-xl object-cover shrink-0" />
                                    : <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs shrink-0" style={{ background: `${ACCENT}30` }}>{l.speaker[0]}</div>
                                ) : <div className="w-8 shrink-0" />)}
                                <div className={`max-w-[74%] ${isHost ? 'items-end' : 'items-start'} flex flex-col`}>
                                    {showName && !isHost && <span className="text-[10.5px] text-white/45 mb-0.5 ml-1">{l.speaker}</span>}
                                    <div className={`px-3.5 py-2 rounded-2xl text-[13px] leading-relaxed break-words ${isHost ? 'text-[#0a0b0f] rounded-tr-md' : 'bg-white/[0.07] text-white/90 border border-white/[0.06] rounded-tl-md'}`}
                                        style={isHost ? { background: ACCENT } : undefined}>
                                        {l.text}
                                    </div>
                                </div>
                                {isHost && (showName ? <TokenImg value={host.avatar} alt="" className="w-8 h-8 rounded-xl object-cover shrink-0" /> : <div className="w-8 shrink-0" />)}
                            </div>
                        );
                    })}
                    <div ref={endRef} />
                </div>
                <div className="shrink-0 p-4 pb-6 flex gap-2">
                    <button aria-label="删除这个群" onClick={() => askConfirm({
                        title: `删除「${open.name}」？`, desc: '这个群和里面的聊天记录都会删除，无法恢复。', confirmLabel: '删除', danger: true,
                        onConfirm: () => { saveGroups(list => list.filter(g => g.id !== open.id)); setOpenId(null); },
                    })} className="w-12 rounded-2xl flex items-center justify-center bg-white/[0.05] border border-white/[0.08] text-rose-300/80 active:scale-95 transition">
                        <Trash size={18} weight="bold" />
                    </button>
                    <button disabled={busy} onClick={() => peek(open)}
                        className="flex-1 py-3 rounded-2xl text-[13.5px] font-semibold text-[#0a0b0f] flex items-center justify-center gap-2 active:scale-[0.99] transition disabled:opacity-60"
                        style={{ background: ACCENT }}>
                        {busy ? <div className="w-4 h-4 border-2 border-black/20 border-t-black/70 rounded-full animate-spin" /> : <ArrowsClockwise size={16} weight="bold" />}
                        {busy ? '偷看中…' : open.lines.length ? '继续偷看' : '偷看他们在聊什么'}
                    </button>
                </div>
            </Shell>
        );
    }

    // ── 群列表 ──
    return (
        <Shell title="朋友群" sub={`${host.name} 的群聊`} onBack={onBack}
            right={<button aria-label="新建群" onClick={() => setDraft(emptyDraft())} className="text-white/80 active:scale-90 transition"><Plus size={20} weight="bold" /></button>}>
            <div className="flex-1 overflow-y-auto px-4 pt-1 pb-10 space-y-2.5 no-scrollbar overscroll-contain">
                {groups.length === 0 && (
                    <div className="flex flex-col items-center justify-center pt-20 gap-4 text-white/40">
                        <ChatsCircle size={44} weight="light" />
                        <span className="text-[12px]">{host.name} 还没有朋友群</span>
                        <button onClick={() => setDraft(emptyDraft())} className="px-5 py-2.5 rounded-full text-[13px] font-semibold text-[#0a0b0f] active:scale-95 transition" style={{ background: ACCENT }}>新建一个群</button>
                    </div>
                )}
                {[...groups].sort((a, b) => b.updatedAt - a.updatedAt).map(g => {
                    const last = g.lines[g.lines.length - 1];
                    const count = friendGroupMembers(g, host, characters).length;
                    return (
                        <button key={g.id} onClick={() => setOpenId(g.id)}
                            className="w-full flex items-center gap-3.5 rounded-2xl p-3.5 bg-white/[0.035] border border-white/[0.06] text-left active:scale-[0.99] transition">
                            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-lg font-semibold"
                                style={{ background: `linear-gradient(135deg, ${ACCENT}40, ${ACCENT}10)`, color: ACCENT }}>{g.name[0]}</div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline gap-2">
                                    <span className="font-semibold text-[13.5px] text-white/95 truncate">{g.name}（{count}）</span>
                                </div>
                                <div className="text-[11.5px] text-white/45 truncate mt-0.5">{last ? `${last.speaker}: ${last.text}` : '还没有聊天'}</div>
                            </div>
                        </button>
                    );
                })}
            </div>
        </Shell>
    );
};

export default FriendGroupsApp;
