// 自用二改：交际圈档案库。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
// 主角身边的朋友、同学、家人放在这里，不占神经链接。数据和世界书同步见 utils/socialCircle.ts。
import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { affinityLabel, getPair, loadAffinity, notableAffinities, setAffinityValue, subscribeAffinity } from '../utils/affinity';
import { AddressBook, Plus, Heart, UserCircle, ArrowUpRight, Trash, Camera } from '@phosphor-icons/react';
import { useOS } from '../context/OSContext';
import BackButton from '../components/os/BackButton';
import TokenImg from '../components/os/TokenImg';
import { useConfirmDialog } from '../hooks/useConfirmDialog';
import { useLocalBackHandler } from '../hooks/useLocalBackHandler';
import { processImage } from '../utils/file';
import { DB } from '../utils/db';
import { toMountedWorldbook } from '../utils/worldbook';
import { promoteCirclePerson } from '../utils/circlePromote';
import { CUSTOM_APP_DATA_CHANGED_EVENT, type CustomAppDataChange } from '../utils/customApps/writes';
import {
    circleOf, circlePersonContent, circleWorldbook, circleWorldbookId, getSocialCircle, loadSocialCircle,
    saveSocialCircle, subscribeSocialCircle, type CirclePerson,
} from '../utils/socialCircle';

type Draft = Omit<CirclePerson, 'createdAt' | 'updatedAt'> & { createdAt?: number };

const newDraft = (ownerCharId: string): Draft => ({
    id: `cp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    ownerCharId, name: '', relation: '', closeness: 'normal', brief: '',
});

const Field: React.FC<{ label: string; value?: string; onChange: (v: string) => void; placeholder?: string; multiline?: boolean; max?: number }> =
    ({ label, value, onChange, placeholder, multiline, max = 500 }) => (
        <label className="block">
            <span className="text-[12px] font-semibold text-slate-500">{label}</span>
            {multiline ? (
                <textarea value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder} maxLength={max} rows={3}
                    className="mt-1 w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-[14px] text-slate-800 placeholder:text-slate-300 outline-none focus:border-sky-400 resize-none" />
            ) : (
                <input value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder} maxLength={max}
                    className="mt-1 w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-[14px] text-slate-800 placeholder:text-slate-300 outline-none focus:border-sky-400" />
            )}
        </label>
    );

const SocialCircleApp: React.FC = () => {
    const { closeApp, characters, activeCharacterId, userProfile, worldbooks, updateWorldbook, deleteWorldbooks, addCharacter, updateCharacter, addToast, addWorldbook } = useOS();
    const people = useSyncExternalStore(subscribeSocialCircle, getSocialCircle, getSocialCircle);
    const [ownerId, setOwnerId] = useState<string>(() => activeCharacterId && characters.some(c => c.id === activeCharacterId) ? activeCharacterId : characters[0]?.id || '');
    const [draft, setDraft] = useState<Draft | null>(null);
    const [busy, setBusy] = useState(false);
    const fileRef = useRef<HTMLInputElement>(null);
    const { requestConfirm, confirmDialog } = useConfirmDialog();

    useEffect(() => { void loadSocialCircle(); }, []);
    const [, setAffTick] = useState(0);
    useEffect(() => { void loadAffinity(); return subscribeAffinity(() => setAffTick(n => n + 1)); }, []);
    useLocalBackHandler(() => { if (draft) { setDraft(null); return true; } return false; }, 70, !!draft);

    const owner = characters.find(c => c.id === ownerId);
    const mine = useMemo(() => circleOf(ownerId, people), [ownerId, people]);
    const close = mine.filter(p => p.closeness === 'close');
    const normal = mine.filter(p => p.closeness !== 'close');

    /** 把这个人写进世界书并挂在主角身上（新的就新增挂载，旧的就更新内容）。 */
    const syncWorldbook = async (p: CirclePerson) => {
        const ownerChar = characters.find(c => c.id === p.ownerCharId);
        if (!ownerChar) return;
        const id = circleWorldbookId(p.id);
        const prev = worldbooks.find(b => b.id === id);
        const book = circleWorldbook(p, ownerChar.name, userProfile.name, prev);
        if (prev) {
            await updateWorldbook(id, { title: book.title, content: book.content, category: book.category, group: book.group, constant: book.constant, key: book.key });
        } else {
            const changed = await DB.addWorldbookMounted(book, ownerChar.id);
            window.dispatchEvent(new CustomEvent<CustomAppDataChange>(CUSTOM_APP_DATA_CHANGED_EVENT, {
                detail: { kind: 'worldbook.added', book, characters: changed ? [changed] : [] },
            }));
        }
    };

    const save = async () => {
        if (!draft || busy) return;
        if (!draft.name.trim()) { addToast('请填名字', 'error'); return; }
        setBusy(true);
        try {
            const now = Date.now();
            const person: CirclePerson = {
                ...draft, name: draft.name.trim(), relation: draft.relation.trim(), brief: draft.brief.trim(),
                createdAt: draft.createdAt ?? now, updatedAt: now,
            };
            const list = getSocialCircle();
            await saveSocialCircle(list.some(p => p.id === person.id) ? list.map(p => p.id === person.id ? person : p) : [...list, person]);
            await syncWorldbook(person);
            setDraft(null);
            addToast(`已保存 ${person.name}`, 'success');
        } catch (e) {
            console.error(e);
            addToast('保存失败', 'error');
        } finally {
            setBusy(false);
        }
    };

    const remove = async (p: CirclePerson) => {
        const ok = await requestConfirm({ title: `从交际圈删除「${p.name}」？`, message: '档案和对应的世界书会一起删除，无法恢复。已经升级成正式角色的，那个角色会保留。', confirmText: '删除', variant: 'danger' });
        if (!ok) return;
        await saveSocialCircle(getSocialCircle().filter(x => x.id !== p.id));
        if (worldbooks.some(b => b.id === circleWorldbookId(p.id))) await deleteWorldbooks([circleWorldbookId(p.id)]);
        setDraft(null);
    };

    /** 升级成正式角色：可以私聊、拉进群聊，主角的交际圈也一起挂给 TA。 */
    const promote = async (p: CirclePerson) => {
        const existing = p.promotedCharId && characters.find(c => c.id === p.promotedCharId);
        if (existing) { addToast(`「${p.name}」已经是正式角色了，去神经链接找 TA`, 'info'); return; }
        const ok = await requestConfirm({
            title: `把「${p.name}」升级成正式角色？`,
            message: `会在神经链接里新建「${p.name}」，可以直接私聊、拉进群聊。TA 仍然留在${owner?.name || '主角'}的交际圈里，${owner?.name || '主角'}照样认得 TA。之后在神经链接里可以再补充人设。`,
            confirmText: '升级', variant: 'info',
        });
        if (!ok || !owner) return;
        setBusy(true);
        try {
            await promoteCirclePerson(p, owner, userProfile, { addCharacter, updateCharacter, addWorldbook });
            setDraft(null);
            addToast(`「${p.name}」已经在神经链接里了`, 'success');
        } catch (e) {
            console.error(e);
            addToast('升级失败', 'error');
        } finally {
            setBusy(false);
        }
    };

    const pickAvatar = async (file?: File) => {
        if (!file || !draft) return;
        try {
            const url = await processImage(file, { maxWidth: 256, quality: 0.85 });
            setDraft(d => d ? { ...d, avatar: url } : d);
        } catch (e: any) {
            addToast(e?.message || '图片处理失败', 'error');
        }
    };

    const Card: React.FC<{ p: CirclePerson }> = ({ p }) => (
        <button onClick={() => setDraft({ ...p })}
            className="w-full flex items-center gap-3 rounded-2xl bg-white p-3 text-left border border-slate-100 shadow-sm active:scale-[0.99] transition">
            {p.avatar
                ? <TokenImg value={p.avatar} alt="" className="w-11 h-11 rounded-full object-cover shrink-0" />
                : <div className="w-11 h-11 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center font-bold shrink-0">{p.name[0]}</div>}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                    <span className="font-bold text-[14px] text-slate-800 truncate">{p.name}</span>
                    {p.relation && <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500 shrink-0">{p.relation}</span>}
                    {p.promotedCharId && characters.some(c => c.id === p.promotedCharId) && <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 shrink-0">正式角色</span>}
                    {owner && (() => { const v = getPair(owner, owner.name, p.name).value; return <span className={`ml-auto text-[11px] px-1.5 py-0.5 rounded-full shrink-0 ${v >= 25 ? 'bg-rose-50 text-rose-500' : v >= 0 ? 'bg-slate-50 text-slate-400' : 'bg-indigo-50 text-indigo-500'}`}>{affinityLabel(v)} {v}</span>; })()}
                </div>
                <div className="text-[12px] text-slate-400 truncate mt-0.5">{p.brief || p.handle || '还没写介绍'}</div>
            </div>
        </button>
    );

    // ── 编辑页 ──
    if (draft) {
        const isNew = !people.some(p => p.id === draft.id);
        const saved = people.find(p => p.id === draft.id);
        const isClose = draft.closeness === 'close';
        return (
            <div className="h-full w-full bg-slate-50 flex flex-col">
                <div className="shrink-0 bg-slate-50 border-b border-slate-200" style={{ paddingTop: 'var(--chrome-top)' }}>
                    <div className="flex items-center gap-2 px-4 py-3">
                        <BackButton onClick={() => setDraft(null)} className="text-slate-700" />
                        <h1 className="text-[17px] font-bold text-slate-800 flex-1 truncate">{isNew ? '新增熟人' : draft.name || '编辑'}</h1>
                        <button disabled={busy} onClick={save} className="px-4 py-1.5 rounded-full bg-sky-500 text-white text-[13px] font-bold active:scale-95 transition disabled:opacity-50">保存</button>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4 pb-24">
                    <div className="flex items-center gap-4">
                        <button onClick={() => fileRef.current?.click()} aria-label="换头像" className="relative w-16 h-16 rounded-full shrink-0 active:scale-95 transition">
                            {draft.avatar
                                ? <TokenImg value={draft.avatar} alt="" className="w-16 h-16 rounded-full object-cover" />
                                : <div className="w-16 h-16 rounded-full bg-sky-100 text-sky-500 flex items-center justify-center"><UserCircle size={36} /></div>}
                            <span className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500"><Camera size={13} weight="bold" /></span>
                        </button>
                        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => { void pickAvatar(e.target.files?.[0]); e.target.value = ''; }} />
                        <div className="flex-1 space-y-2">
                            <Field label="名字" value={draft.name} onChange={v => setDraft({ ...draft, name: v })} placeholder="例如：김민수" max={30} />
                        </div>
                    </div>
                    <Field label={`跟${owner?.name || '主角'}的关系`} value={draft.relation} onChange={v => setDraft({ ...draft, relation: v })} placeholder="例如：好兄弟、大学同学、妹妹" max={30} />
                    <div>
                        <span className="text-[12px] font-semibold text-slate-500">亲近程度</span>
                        <div className="mt-1 grid grid-cols-2 gap-2">
                            {(['close', 'normal'] as const).map(k => (
                                <button key={k} type="button" onClick={() => setDraft({ ...draft, closeness: k })}
                                    className={`rounded-xl py-2.5 text-[13px] font-bold border transition ${draft.closeness === k ? 'bg-sky-500 text-white border-sky-500' : 'bg-white text-slate-500 border-slate-200'}`}>
                                    {k === 'close' ? '亲近（可写更多细节）' : '普通'}
                                </button>
                            ))}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1.5">{isClose ? `${owner?.name || '主角'}每次聊天都会记得这个人。` : `聊到这个人的名字或网名时，${owner?.name || '主角'}才会想起 TA。`}</p>
                    </div>
                    <Field label="一句话介绍" value={draft.brief} onChange={v => setDraft({ ...draft, brief: v })} placeholder="例如：同一个篮球社，嘴贫但讲义气" multiline max={300} />
                    <Field label="哔哔 / Spark 网名" value={draft.handle} onChange={v => setDraft({ ...draft, handle: v })} placeholder="例如：minsu_0412" max={30} />
                    <Field label={`跟${userProfile.name}的关系`} value={draft.relationToUser} onChange={v => setDraft({ ...draft, relationToUser: v })} placeholder="例如：见过几次面、偷偷喜欢你" max={200} />
                    <Field label="秘密（只有很信任的人才知道，不会出现在动态里）" value={draft.secret} onChange={v => setDraft({ ...draft, secret: v })} placeholder="例如：其实在偷偷准备转学、暗恋学妹" multiline max={300} />
                    {saved && owner && (() => {
                        const bond = getPair(owner, owner.name, saved.name);
                        const others = notableAffinities(owner).filter(x => (x.a === saved.name || x.b === saved.name) && x.a !== owner.name && x.b !== owner.name);
                        return (
                            <div className="rounded-2xl bg-white border border-slate-100 p-3 space-y-2">
                                <div className="flex items-center justify-between text-[12px] font-bold text-slate-500"><span>跟{owner.name}的好感度</span><span className="text-rose-500">{affinityLabel(bond.value)} · {bond.value}</span></div>
                                <input type="range" min={-100} max={100} value={bond.value} onChange={e => void setAffinityValue(owner, owner.name, saved.name, Number(e.target.value))} className="w-full accent-rose-400" />
                                {bond.lastReason && <div className="text-[11px] text-slate-400">最近：{bond.lastReason}</div>}
                                {others.length > 0 && <div className="pt-1 space-y-1">{others.map(x => <div key={`${x.a}|${x.b}`} className="text-[12px] text-slate-500">跟{x.a === saved.name ? x.b : x.a}：{affinityLabel(x.value)}（{x.value}）{x.lastReason ? ` · ${x.lastReason}` : ''}</div>)}</div>}
                                <div className="text-[11px] text-slate-400 leading-snug">会随着日常里发生的事变化，过几天也会慢慢回到原本的样子。</div>
                            </div>
                        );
                    })()}
                    {isClose && (
                        <div className="space-y-4 rounded-2xl bg-sky-50/70 border border-sky-100 p-3">
                            <div className="flex items-center gap-1.5 text-sky-600 text-[12px] font-bold"><Heart size={14} weight="fill" /> 亲近的人才有的细节</div>
                            <Field label="性格" value={draft.personality} onChange={v => setDraft({ ...draft, personality: v })} multiline />
                            <Field label="说话方式" value={draft.speakingStyle} onChange={v => setDraft({ ...draft, speakingStyle: v })} placeholder="例如：爱用釜山方言，句尾常加「마」" multiline />
                            <Field label="外貌" value={draft.appearance} onChange={v => setDraft({ ...draft, appearance: v })} multiline />
                            <Field label="背景经历" value={draft.background} onChange={v => setDraft({ ...draft, background: v })} multiline max={1000} />
                            <Field label="其他补充" value={draft.notes} onChange={v => setDraft({ ...draft, notes: v })} multiline max={1000} />
                        </div>
                    )}
                    {saved && (
                        <div className="space-y-2 pt-2">
                            <button disabled={busy} onClick={() => promote(saved)}
                                className="w-full py-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 text-[13px] font-bold flex items-center justify-center gap-1.5 active:scale-[0.99] transition disabled:opacity-50">
                                <ArrowUpRight size={16} weight="bold" />
                                {saved.promotedCharId && characters.some(c => c.id === saved.promotedCharId) ? '已是正式角色' : '升级成可以聊天的正式角色'}
                            </button>
                            <button onClick={() => remove(saved)}
                                className="w-full py-3 rounded-2xl bg-white border border-rose-200 text-rose-500 text-[13px] font-bold flex items-center justify-center gap-1.5 active:scale-[0.99] transition">
                                <Trash size={16} weight="bold" /> 从交际圈删除
                            </button>
                        </div>
                    )}
                </div>
                {confirmDialog}
            </div>
        );
    }

    // ── 列表 ──
    return (
        <div className="h-full w-full bg-slate-50 flex flex-col">
            <div className="shrink-0 bg-slate-50" style={{ paddingTop: 'var(--chrome-top)' }}>
                <div className="flex items-center gap-2 px-4 py-3">
                    <BackButton onClick={closeApp} className="text-slate-700" />
                    <h1 className="text-[19px] font-bold text-slate-800 flex items-center gap-2 flex-1"><AddressBook size={22} weight="fill" className="text-sky-500" /> 交际圈</h1>
                    {owner && (
                        <button onClick={() => setDraft(newDraft(owner.id))} aria-label="新增熟人"
                            className="w-9 h-9 rounded-full bg-sky-500 text-white flex items-center justify-center active:scale-90 transition"><Plus size={18} weight="bold" /></button>
                    )}
                </div>
                <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pb-3">
                    {characters.map(c => (
                        <button key={c.id} onClick={() => setOwnerId(c.id)}
                            className={`flex items-center gap-1.5 shrink-0 rounded-full pl-1 pr-3 py-1 border text-[13px] font-semibold transition ${c.id === ownerId ? 'bg-sky-500 text-white border-sky-500' : 'bg-white text-slate-600 border-slate-200'}`}>
                            <TokenImg value={c.avatar} alt="" className="w-6 h-6 rounded-full object-cover" />
                            {c.name}
                        </button>
                    ))}
                </div>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-24 space-y-5">
                {!owner && <p className="text-center text-slate-400 text-[13px] pt-20">先在神经链接里建一个主角</p>}
                {owner && mine.length === 0 && (
                    <div className="flex flex-col items-center pt-16 gap-3 text-slate-400">
                        <AddressBook size={48} weight="light" />
                        <p className="text-[13px] text-center leading-relaxed">把 {owner.name} 身边的朋友、同学、家人放进来。<br />他们会出现在哔哔、Spark 和朋友群里，{owner.name} 聊天时也会记得他们。</p>
                        <button onClick={() => setDraft(newDraft(owner.id))} className="mt-2 px-5 py-2.5 rounded-full bg-sky-500 text-white text-[13px] font-bold active:scale-95 transition">新增第一个熟人</button>
                    </div>
                )}
                {close.length > 0 && (
                    <section>
                        <h2 className="text-[12px] font-bold text-slate-400 mb-2 flex items-center gap-1"><Heart size={13} weight="fill" className="text-rose-400" /> 亲近的人 · {close.length}</h2>
                        <div className="space-y-2">{close.map(p => <Card key={p.id} p={p} />)}</div>
                    </section>
                )}
                {normal.length > 0 && (
                    <section>
                        <h2 className="text-[12px] font-bold text-slate-400 mb-2">其他熟人 · {normal.length}</h2>
                        <div className="space-y-2">{normal.map(p => <Card key={p.id} p={p} />)}</div>
                    </section>
                )}
            </div>
            {confirmDialog}
        </div>
    );
};

export default SocialCircleApp;
