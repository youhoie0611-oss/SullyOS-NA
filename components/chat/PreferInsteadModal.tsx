// 自用二改：「比起这样说」—— 长按角色的消息，告诉 TA 你更喜欢怎样的说法和做法（utils/preferInstead.ts）。
import React, { useEffect, useState } from 'react';
import Modal from '../os/Modal';
import { addPreference, getPreferences, removePreference, type PreferItem } from '../../utils/preferInstead';

interface Props { isOpen: boolean; charId: string; charName: string; original?: string; onClose: () => void; onSaved?: () => void }

const PreferInsteadModal: React.FC<Props> = ({ isOpen, charId, charName, original, onClose, onSaved }) => {
    const [value, setValue] = useState('');
    const [items, setItems] = useState<PreferItem[]>([]);
    useEffect(() => { if (isOpen) { setValue(''); void getPreferences(charId).then(setItems); } }, [isOpen, charId]);
    const submit = async () => {
        if (!value.trim()) return;
        setItems(await addPreference(charId, charName, value, original));
        setValue('');
        onSaved?.();
        onClose();
    };
    return (
        <Modal isOpen={isOpen} title="比起这样说…" onClose={onClose}
            footer={<div className="flex gap-2 w-full">
                <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-600 font-bold text-sm">取消</button>
                <button onClick={() => void submit()} disabled={!value.trim()} className="flex-1 py-2.5 rounded-xl bg-primary text-white font-bold text-sm disabled:opacity-50">记住</button>
            </div>}>
            {original && <div className="rounded-xl bg-slate-50 px-3 py-2 text-[13px] text-slate-500 mb-2 line-clamp-3">{charName}：{original}</div>}
            <textarea autoFocus value={value} onChange={e => setValue(e.target.value)} rows={3} maxLength={300}
                placeholder={`我更喜欢${charName}……（例如：直接说想我，不要绕弯；少用省略号；生气的时候也会先哄我）`}
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2.5 text-[14px] text-slate-800 outline-none focus:border-primary resize-none" />
            <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">{charName} 之后会照这个调整，而且比世界书更优先。</p>
            {items.length > 0 && <div className="mt-3">
                <div className="text-[11px] text-slate-400 mb-1">已经记住的（{items.length}）</div>
                <ul className="space-y-1.5 max-h-40 overflow-y-auto">
                    {items.slice().reverse().map(i => (
                        <li key={i.id} className="flex items-start gap-2 text-[12.5px] text-slate-700">
                            <span className="flex-1">{i.prefer}</span>
                            <button onClick={() => void removePreference(charId, charName, i.id).then(setItems)} className="text-[11px] text-rose-400 shrink-0">删除</button>
                        </li>
                    ))}
                </ul>
            </div>}
        </Modal>
    );
};

export default PreferInsteadModal;
