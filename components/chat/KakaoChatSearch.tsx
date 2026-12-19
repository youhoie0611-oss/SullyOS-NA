// 自用二改：聊天内搜寻（像 KakaoTalk）。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
// 打字找整段聊天记录（不只画面上的），用上下箭头一笔一笔跳过去，跳到的那则会闪一下。
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CaretDown, CaretUp, MagnifyingGlass, X } from '@phosphor-icons/react';
import { DB } from '../../utils/db';
import type { Message } from '../../types';

export function searchMessages(all: Message[], query: string): Message[] {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return all.filter(m => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.toLowerCase().includes(q));
}

const KakaoChatSearch: React.FC<{ charId: string; dark: boolean; onJump: (messageId: number) => void; onClose: () => void }> = ({ charId, dark, onJump, onClose }) => {
    const [query, setQuery] = useState('');
    const [all, setAll] = useState<Message[] | null>(null);
    const [pos, setPos] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    useEffect(() => { void DB.getMessagesByCharId(charId, true).then(setAll).catch(() => setAll([])); inputRef.current?.focus(); }, [charId]);
    const hits = useMemo(() => (all ? searchMessages(all, query) : []), [all, query]);
    // 从最新的一笔开始往回找（KakaoTalk 也是这样）
    const jumped = useRef(false);
    useEffect(() => { jumped.current = false; setPos(hits.length ? hits.length - 1 : 0); }, [hits]);
    const go = (next: number) => {
        if (!hits.length) return;
        const i = Math.max(0, Math.min(hits.length - 1, next));
        setPos(i);
        jumped.current = true;
        onJump(hits[i].id);
    };
    const ink = dark ? '#f2f2f2' : '#1a1a1a';
    return (
        <div className="kakao-search shrink-0 flex items-center gap-2 px-3 py-2" style={{ background: dark ? '#1c1c1e' : '#ffffff', color: ink, borderBottom: `1px solid ${dark ? '#2c2c2e' : '#e5e5e5'}` }}>
            <div className="flex-1 flex items-center gap-1.5 rounded-xl px-2.5 py-1.5" style={{ background: dark ? '#2c2c2e' : '#f2f2f2' }}>
                <MagnifyingGlass className="w-4 h-4 shrink-0 opacity-60" />
                <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { if (!jumped.current) { jumped.current = true; go(pos); } else go(pos - 1); } }}
                    placeholder="搜寻聊天内容" className="flex-1 min-w-0 bg-transparent outline-none text-[14px]" style={{ color: ink }} />
                {query && <span className="text-[12px] opacity-60 shrink-0">{hits.length ? `${pos + 1}/${hits.length}` : all ? '0' : '…'}</span>}
            </div>
            <button aria-label="上一笔（更早）" disabled={!hits.length || (jumped.current && pos <= 0)} onClick={() => go(jumped.current ? pos - 1 : pos)} className="p-1.5 disabled:opacity-30"><CaretUp className="w-5 h-5" /></button>
            <button aria-label="下一笔（更新）" disabled={!hits.length || pos >= hits.length - 1} onClick={() => go(pos + 1)} className="p-1.5 disabled:opacity-30"><CaretDown className="w-5 h-5" /></button>
            <button aria-label="关闭搜寻" onClick={onClose} className="p-1.5"><X className="w-5 h-5" /></button>
        </div>
    );
};
export default KakaoChatSearch;
