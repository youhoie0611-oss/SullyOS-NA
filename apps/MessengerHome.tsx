// 自用二改：聊天 App 的首页，像通讯软件那样分「好友 / 聊天 / 通话 / 更多」。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
// 剧情里（日常）认识的人会出现在「可以添加的好友」，按「添加」才会变成能私聊的正式角色，不按就不加。
import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { CaretLeft, CaretRight, ChatCircle, ChatsCircle, DotsThree, MagnifyingGlass, Phone, User, UserPlus, Users, AddressBook, SunHorizon, X } from '@phosphor-icons/react';
import { useOS } from '../context/OSContext';
import TokenImg from '../components/os/TokenImg';
import { useLocalBackHandler } from '../hooks/useLocalBackHandler';
import { DB } from '../utils/db';
import { AppID, type CharacterProfile, type Message } from '../types';
import { chatCharacterDisplayName } from '../utils/characterRemark';
import { getSocialCircle, loadSocialCircle, saveSocialCircle, subscribeSocialCircle, type CirclePerson } from '../utils/socialCircle';
import { getLifeEventsSync, loadLifeEvents } from '../utils/lifeEventsStore';
import { promoteCirclePerson } from '../utils/circlePromote';
import { KAKAO_COLORS, prefersKakaoDark } from '../utils/kakaoChat';
import { clearChatListEntry, wantsChatListEntry } from '../utils/messengerEntry';
import { formatWon, getWalletSync, loadWallet, subscribeWallet, walletRecord } from '../utils/modWallet';
import { Wallet as WalletIcon } from '@phosphor-icons/react';

type Tab = 'friends' | 'chats' | 'calls' | 'more';
type Sub = null | 'add' | 'strangers' | 'wallet';

const previewOf = (m?: Message): string => {
    if (!m) return '';
    if (m.type === 'text') return String(m.content || '').replace(/\s+/g, ' ').slice(0, 60);
    const label: Record<string, string> = { image: '[图片]', emoji: '[表情]', voice: '[语音]', transfer: '[送金]', music_card: '[音乐]', theater_card: '[日常片段]', call_log: '[通话]', location: '[位置]', sticker: '[贴图]', red_packet: '[红包]' };
    return label[m.type] || '[消息]';
};
const timeOf = (ts?: number): string => {
    if (!ts) return '';
    const d = new Date(ts); const now = new Date();
    if (d.toDateString() === now.toDateString()) return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const y = new Date(now); y.setDate(now.getDate() - 1);
    if (d.toDateString() === y.toDateString()) return '昨天';
    return `${d.getMonth() + 1}月${d.getDate()}日`;
};

const Avatar: React.FC<{ src?: string; name: string; size?: number }> = ({ src, name, size = 48 }) => src
    ? <TokenImg value={src} alt="" className="object-cover shrink-0" style={{ width: size, height: size, borderRadius: size * 0.38 }} />
    : <div className="shrink-0 grid place-items-center text-white font-semibold" style={{ width: size, height: size, borderRadius: size * 0.38, background: 'linear-gradient(135deg,#9fb3c8,#7d93ab)', fontSize: size * 0.4 }}>{name.slice(-1)}</div>;

export const MessengerHome: React.FC<{ onOpenChat: (charId: string) => void }> = ({ onOpenChat }) => {
    const { closeApp, openApp, characters, userProfile, unreadMessages, setActiveCharacterId, theme, addCharacter, updateCharacter, addWorldbook, addToast, lastMsgTimestamp } = useOS();
    const dark = prefersKakaoDark(theme);
    const c = dark ? { bg: '#111112', card: '#1c1c1e', ink: '#f2f2f2', sub: '#8e8e93', line: '#2c2c2e' } : { bg: '#ffffff', card: '#f6f6f6', ink: '#1a1a1a', sub: '#8a8a8a', line: '#efefef' };
    const [tab, setTab] = useState<Tab>('chats');
    const [sub, setSub] = useState<Sub>(null);
    const [query, setQuery] = useState<string | null>(null);
    const [lastByChar, setLastByChar] = useState<Record<string, Message | undefined>>({});
    const [busyId, setBusyId] = useState<string | null>(null);
    const circle = useSyncExternalStore(subscribeSocialCircle, getSocialCircle, getSocialCircle);
    const [, setLifeTick] = useState(0);

    useLocalBackHandler(() => { if (query !== null) { setQuery(null); return true; } if (sub) { setSub(null); return true; } return false; }, 60, !!sub || query !== null);
    useEffect(() => { void loadSocialCircle(); void loadLifeEvents().then(() => setLifeTick(n => n + 1)); }, []);
    useEffect(() => {
        let alive = true;
        (async () => {
            const entries = await Promise.all(characters.map(async ch => {
                try { const [m] = await DB.getRecentMessagesByCharId(ch.id, 1); return [ch.id, m] as const; } catch { return [ch.id, undefined] as const; }
            }));
            if (alive) setLastByChar(Object.fromEntries(entries));
        })();
        return () => { alive = false; };
    }, [characters.length, lastMsgTimestamp]);

    const charById = useMemo(() => new Map(characters.map(ch => [ch.id, ch])), [characters]);
    const metNames = useMemo(() => {
        const s = new Set<string>();
        for (const e of getLifeEventsSync()) {
            for (const n of e.participants) s.add(`${e.ownerCharId}|${n}`);
            for (const id of e.participantIds || []) s.add(`id|${id}`);
        }
        return s;
    }, [circle, lastMsgTimestamp]);
    const promotedAlive = (p: CirclePerson) => !!p.promotedCharId && charById.has(p.promotedCharId);
    const addable = circle.filter(p => !promotedAlive(p) && !p.dismissed && charById.has(p.ownerCharId));
    const met = addable.filter(p => (metNames.has(`id|${p.id}`) || metNames.has(`${p.ownerCharId}|${p.name}`)));
    const requests = circle.filter(promotedAlive).sort((a, b) => (b.promotedAt || b.updatedAt) - (a.promotedAt || a.updatedAt));

    const chats = useMemo(() => [...characters].sort((a, b) => (lastByChar[b.id]?.timestamp || 0) - (lastByChar[a.id]?.timestamp || 0)), [characters, lastByChar]);
    const q = (query || '').trim().toLowerCase();
    const matches = (name: string) => !q || name.toLowerCase().includes(q);

    const add = async (p: CirclePerson) => {
        const owner = charById.get(p.ownerCharId);
        if (!owner || busyId) return;
        setBusyId(p.id);
        try {
            const id = await promoteCirclePerson(p, owner, userProfile, { addCharacter, updateCharacter: (cid, u) => updateCharacter(cid, u), addWorldbook });
            addToast(`已添加「${p.name}」为好友`, 'success');
            void id;
        } catch (e) { console.error(e); addToast('添加失败', 'error'); }
        finally { setBusyId(null); }
    };
    const dismiss = async (p: CirclePerson) => {
        await saveSocialCircle(getSocialCircle().map(x => x.id === p.id ? { ...x, dismissed: true, updatedAt: Date.now() } : x));
    };
    const call = (id: string) => { setActiveCharacterId(id); openApp(AppID.Call); };

    const Header: React.FC<{ title: string; onBack: () => void; right?: React.ReactNode; center?: boolean }> = ({ title, onBack, right, center }) => (
        <div className="shrink-0 flex items-center gap-2 px-3 pb-2" style={{ paddingTop: 'calc(var(--chrome-top) + 6px)', color: c.ink }}>
            <button onClick={onBack} className="p-1.5 -ml-1 rounded-full active:bg-black/10" aria-label="返回"><CaretLeft className="w-6 h-6" /></button>
            <div className={`flex-1 text-[22px] font-bold ${center ? 'text-center text-[18px] pr-8' : ''}`}>{title}</div>
            {right}
        </div>
    );
    const Row: React.FC<{ onClick?: () => void; children: React.ReactNode }> = ({ onClick, children }) => (
        <div onClick={onClick} className={`flex items-center gap-3 px-4 py-2.5 ${onClick ? 'cursor-pointer active:bg-black/5' : ''}`}>{children}</div>
    );
    const Section: React.FC<{ title: string }> = ({ title }) => <div className="px-4 pt-4 pb-1 text-[13px]" style={{ color: c.sub }}>{title}</div>;
    const AddButton: React.FC<{ p: CirclePerson }> = ({ p }) => (
        <div className="flex items-center gap-1.5 shrink-0">
            <button onClick={(e) => { e.stopPropagation(); void dismiss(p); }} className="p-1.5 rounded-full active:bg-black/10" style={{ color: c.sub }} aria-label="不加"><X className="w-4 h-4" /></button>
            <button disabled={busyId === p.id} onClick={(e) => { e.stopPropagation(); void add(p); }} className="px-4 py-1.5 rounded-full text-[14px] font-semibold disabled:opacity-50" style={{ background: KAKAO_COLORS.yellow, color: KAKAO_COLORS.yellowText }}>{busyId === p.id ? '添加中' : '添加'}</button>
        </div>
    );
    const personLine = (p: CirclePerson) => {
        const owner = charById.get(p.ownerCharId);
        return [p.relation && owner ? `${owner.name}的${p.relation}` : p.relation, p.brief].filter(Boolean).join(' · ');
    };

    const searchIcon = <button onClick={() => setQuery('')} className="p-1.5 rounded-full active:bg-black/10" aria-label="搜索"><MagnifyingGlass className="w-6 h-6" /></button>;
    const searchBar = query !== null && (
        <div className="px-4 pb-2 flex items-center gap-2">
            <input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索名字" className="flex-1 rounded-xl px-3 py-2 text-[14px] outline-none" style={{ background: c.card, color: c.ink }} />
            <button onClick={() => setQuery(null)} className="text-[14px]" style={{ color: c.sub }}>取消</button>
        </div>
    );

    if (sub === 'wallet') return <WalletPage c={c} onBack={() => setSub(null)} />;

    if (sub === 'add' || sub === 'strangers') {
        const list = sub === 'strangers' ? met : addable;
        return (
            <div className="h-full w-full flex flex-col" style={{ background: c.bg, color: c.ink }}>
                <Header title={sub === 'strangers' ? '陌生人消息' : '添加好友'} onBack={() => setSub(null)} center />
                <div className="flex-1 overflow-y-auto pb-8" style={{ borderTop: `1px solid ${c.line}` }}>
                    {sub === 'add' && met.length > 0 && <Section title="剧情里认识的人" />}
                    {(sub === 'add' ? met : list).map(p => (
                        <Row key={p.id}><Avatar src={p.avatar} name={p.name} /><div className="flex-1 min-w-0"><div className="text-[16px] font-medium truncate">{p.name}</div><div className="text-[13px] truncate" style={{ color: c.sub }}>{sub === 'strangers' ? `在${charById.get(p.ownerCharId)?.name || '主角'}的日常里见过，还没加好友` : personLine(p)}</div></div><AddButton p={p} /></Row>
                    ))}
                    {sub === 'add' && addable.filter(p => !met.includes(p)).length > 0 && <Section title="交际圈里的其他人" />}
                    {sub === 'add' && addable.filter(p => !met.includes(p)).map(p => (
                        <Row key={p.id}><Avatar src={p.avatar} name={p.name} /><div className="flex-1 min-w-0"><div className="text-[16px] font-medium truncate">{p.name}</div><div className="text-[13px] truncate" style={{ color: c.sub }}>{personLine(p)}</div></div><AddButton p={p} /></Row>
                    ))}
                    {list.length === 0 && <div className="px-6 py-10 text-center text-[13px]" style={{ color: c.sub }}>{sub === 'strangers' ? '目前没有陌生人消息。主角在「日常」里碰到交际圈的人之后，没加好友的会出现在这里。' : '目前没有可以添加的人。在「交际圈」里给主角加朋友，或在「日常」里偷看主角碰到的人。'}</div>}
                    {sub === 'add' && requests.length > 0 && <>
                        <Section title="我发出的申请" />
                        {requests.map(p => (
                            <Row key={p.id} onClick={() => onOpenChat(p.promotedCharId!)}><Avatar src={charById.get(p.promotedCharId!)?.avatar || p.avatar} name={p.name} size={44} /><div className="flex-1 min-w-0"><div className="text-[16px] truncate">{p.name}</div><div className="text-[13px] truncate" style={{ color: c.sub }}>「你好，我是{userProfile.name}」</div></div><div className="text-right shrink-0"><div className="text-[11px]" style={{ color: c.sub }}>{p.promotedAt ? new Date(p.promotedAt).toLocaleDateString('zh-CN') : ''}</div><div className="text-[13px] text-emerald-600">✓ 已通过</div></div></Row>
                        ))}
                    </>}
                </div>
            </div>
        );
    }

    const totalUnread = characters.reduce((n, ch) => n + (Number(unreadMessages?.[ch.id]) || 0), 0);
    const titles: Record<Tab, string> = { friends: '好友', chats: '聊天', calls: '通话', more: '更多' };
    return (
        <div className="h-full w-full flex flex-col" style={{ background: c.bg, color: c.ink }}>
            <Header title={titles[tab]} onBack={closeApp} right={<div className="flex items-center gap-1">
                {tab === 'friends' && <button onClick={() => setSub('add')} className="p-1.5 rounded-full active:bg-black/10" aria-label="添加好友"><UserPlus className="w-6 h-6" /></button>}
                {tab === 'chats' && <button onClick={() => openApp(AppID.GroupChat)} className="p-1.5 rounded-full active:bg-black/10" aria-label="群聊"><Users className="w-6 h-6" /></button>}
                {tab !== 'more' && searchIcon}
            </div>} />
            {searchBar}
            <div className="flex-1 overflow-y-auto pb-4">
                {tab === 'friends' && <>
                    <Row><Avatar src={userProfile.avatar} name={userProfile.name || '我'} size={58} /><div className="flex-1 min-w-0"><div className="text-[18px] font-semibold truncate">{userProfile.name || '我'}</div><div className="text-[13px] truncate" style={{ color: c.sub }}>{userProfile.bio || ''}</div></div></Row>
                    <div className="mx-4 my-1" style={{ borderTop: `1px solid ${c.line}` }} />
                    <Row onClick={() => setSub('add')}><div className="w-11 h-11 rounded-2xl grid place-items-center" style={{ background: c.card }}><UserPlus className="w-5 h-5" /></div><div className="flex-1 text-[16px]">新的好友申请</div><CaretRight className="w-4 h-4" style={{ color: c.sub }} /></Row>
                    <Row onClick={() => setSub('add')}><div className="w-11 h-11 rounded-2xl grid place-items-center" style={{ background: c.card }}><Users className="w-5 h-5" /></div><div className="flex-1 text-[16px]">可以添加的好友</div><span className="text-[14px] mr-1" style={{ color: c.sub }}>{addable.length} 人</span><CaretRight className="w-4 h-4" style={{ color: c.sub }} /></Row>
                    <div className="mx-4 my-1" style={{ borderTop: `1px solid ${c.line}` }} />
                    <Section title={`好友 ${characters.length}`} />
                    {characters.filter(ch => matches(chatCharacterDisplayName(ch))).map(ch => (
                        <Row key={ch.id} onClick={() => onOpenChat(ch.id)}><Avatar src={ch.avatar} name={ch.name} /><div className="flex-1 min-w-0"><div className="text-[16px] truncate">{chatCharacterDisplayName(ch)}</div><div className="text-[13px] truncate" style={{ color: c.sub }}>{ch.description?.split('\n')[0]?.slice(0, 40) || ''}</div></div></Row>
                    ))}
                </>}
                {tab === 'chats' && <>
                    {!q && <Row onClick={() => setSub('strangers')}><div className="w-12 h-12 rounded-[18px] grid place-items-center" style={{ background: dark ? '#3a3520' : '#fff8cf', color: '#8a6d00' }}><ChatCircle className="w-6 h-6" /></div><div className="flex-1 min-w-0"><div className="text-[16px] font-medium">陌生人消息</div><div className="text-[13px] truncate" style={{ color: c.sub }}>没加好友的人</div></div>{met.length > 0 && <span className="text-[13px]" style={{ color: c.sub }}>{met.length}</span>}</Row>}
                    {chats.filter(ch => matches(chatCharacterDisplayName(ch))).map(ch => {
                        const last = lastByChar[ch.id]; const unread = unreadMessages?.[ch.id] || 0;
                        return (
                            <Row key={ch.id} onClick={() => onOpenChat(ch.id)}>
                                <Avatar src={ch.avatar} name={ch.name} size={50} />
                                <div className="flex-1 min-w-0"><div className="text-[16px] font-medium truncate">{chatCharacterDisplayName(ch)}</div><div className="text-[13.5px] truncate" style={{ color: c.sub }}>{previewOf(last)}</div></div>
                                <div className="flex flex-col items-end gap-1 shrink-0"><span className="text-[11.5px]" style={{ color: c.sub }}>{timeOf(last?.timestamp)}</span>{unread > 0 && <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#fa5a3c] text-white text-[11px] font-bold grid place-items-center">{unread > 99 ? '99+' : unread}</span>}</div>
                            </Row>
                        );
                    })}
                </>}
                {tab === 'calls' && characters.filter(ch => matches(chatCharacterDisplayName(ch))).map(ch => (
                    <Row key={ch.id}><Avatar src={ch.avatar} name={ch.name} /><div className="flex-1 min-w-0 text-[16px] truncate">{chatCharacterDisplayName(ch)}</div>
                        <button onClick={() => call(ch.id)} className="p-2 rounded-full active:bg-black/10" aria-label="语音通话"><Phone className="w-6 h-6" /></button></Row>
                ))}
                {tab === 'more' && <div className="grid grid-cols-3 gap-y-6 px-4 pt-4">
                    {[
                        { label: '群聊', icon: <ChatsCircle className="w-7 h-7" />, go: () => openApp(AppID.GroupChat) },
                        { label: '交际圈', icon: <AddressBook className="w-7 h-7" />, go: () => openApp(AppID.SocialCircle) },
                        { label: 'TA的日常', icon: <SunHorizon className="w-7 h-7" />, go: () => openApp(AppID.Date) },
                        { label: '添加好友', icon: <UserPlus className="w-7 h-7" />, go: () => setSub('add') },
                        { label: '我的档案', icon: <User className="w-7 h-7" />, go: () => openApp(AppID.User) },
                        { label: '钱包', icon: <WalletIcon className="w-7 h-7" />, go: () => setSub('wallet') },
                    ].map(x => <button key={x.label} onClick={x.go} className="flex flex-col items-center gap-2 active:opacity-60"><div className="w-14 h-14 rounded-2xl grid place-items-center" style={{ background: c.card }}>{x.icon}</div><span className="text-[13px]">{x.label}</span></button>)}
                </div>}
            </div>
            <div className="shrink-0 grid grid-cols-4" style={{ borderTop: `1px solid ${c.line}`, paddingBottom: 'var(--safe-bottom, 0px)' }}>
                {([['friends', '好友', User], ['chats', '聊天', ChatCircle], ['calls', '通话', Phone], ['more', '更多', DotsThree]] as const).map(([key, label, Icon]) => (
                    <button key={key} onClick={() => { setTab(key); setQuery(null); }} className="flex flex-col items-center gap-0.5 py-2" style={{ color: tab === key ? c.ink : c.sub }}>
                        <span className="relative"><Icon className="w-6 h-6" weight={tab === key ? 'fill' : 'regular'} />{key === 'chats' && totalUnread > 0 && <span className="absolute -top-1 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#fa5a3c] text-white text-[10px] font-bold grid place-items-center">{totalUnread > 99 ? '99+' : totalUnread}</span>}</span><span className="text-[11px]">{label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

/** 自用二改：钱包（韩元）—— 外卖、转账都从这里扣。 */
const WalletPage: React.FC<{ c: { bg: string; card: string; ink: string; sub: string; line: string }; onBack: () => void }> = ({ c, onBack }) => {
    const w = useSyncExternalStore(subscribeWallet, getWalletSync, getWalletSync);
    useEffect(() => { void loadWallet(); }, []);
    const [custom, setCustom] = useState('');
    const topUp = (n: number) => { if (n > 0) void walletRecord(n, '储值'); };
    return (
        <div className="h-full w-full flex flex-col" style={{ background: c.bg, color: c.ink }}>
            <div className="shrink-0 flex items-center gap-2 px-3 pb-2" style={{ paddingTop: 'calc(var(--chrome-top) + 6px)' }}>
                <button onClick={onBack} className="p-1.5 -ml-1 rounded-full active:bg-black/10" aria-label="返回"><CaretLeft className="w-6 h-6" /></button>
                <div className="flex-1 text-center text-[18px] font-bold pr-8">钱包</div>
            </div>
            <div className="flex-1 overflow-y-auto pb-8">
                <div className="mx-4 mt-2 rounded-3xl p-5" style={{ background: KAKAO_COLORS.yellow, color: KAKAO_COLORS.yellowText }}>
                    <div className="text-[13px] opacity-70">余额</div>
                    <div className="text-[32px] font-bold mt-1">{w ? formatWon(w.balance) : '…'}</div>
                    <div className="flex gap-2 mt-4">{[10000, 50000, 100000].map(n => <button key={n} onClick={() => topUp(n)} className="flex-1 rounded-full py-2 text-[13px] font-semibold bg-black/10 active:bg-black/20">+{(n / 10000)}万</button>)}</div>
                    <div className="flex gap-2 mt-2"><input value={custom} onChange={e => setCustom(e.target.value.replace(/[^\d]/g, ''))} inputMode="numeric" placeholder="自订金额" className="flex-1 min-w-0 rounded-full px-3 py-2 text-[13px] bg-white/70 outline-none" />
                        <button onClick={() => { topUp(Number(custom)); setCustom(''); }} className="rounded-full px-4 py-2 text-[13px] font-semibold bg-black text-white">储值</button></div>
                </div>
                <div className="px-4 pt-5 pb-1 text-[13px]" style={{ color: c.sub }}>明细</div>
                {(w?.entries || []).slice().reverse().slice(0, 100).map(e => (
                    <div key={e.id} className="flex items-center gap-3 px-4 py-2.5" style={{ borderBottom: `1px solid ${c.line}` }}>
                        <div className="flex-1 min-w-0"><div className="text-[15px] truncate">{e.label}</div><div className="text-[12px]" style={{ color: c.sub }}>{new Date(e.at).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</div></div>
                        <div className={`text-[15px] font-semibold ${e.amount >= 0 ? 'text-emerald-600' : ''}`}>{e.amount >= 0 ? '+' : ''}{formatWon(e.amount)}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

/** 聊天 App 入口：桌面点进来先看首页，选了人再进聊天；聊天里按返回回首页。 */
const MessengerEntry: React.FC<{ renderChat: (onBackToList: () => void) => React.ReactNode }> = ({ renderChat }) => {
    const { setActiveCharacterId } = useOS();
    const [view, setView] = useState<'list' | 'chat'>(() => wantsChatListEntry() ? 'list' : 'chat');
    useEffect(() => { clearChatListEntry(); }, []);
    if (view === 'list') return <MessengerHome onOpenChat={(id) => { setActiveCharacterId(id); setView('chat'); }} />;
    return <>{renderChat(() => setView('list'))}</>;
};

export default MessengerEntry;
