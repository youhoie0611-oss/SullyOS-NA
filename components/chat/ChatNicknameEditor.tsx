// 自用二改：在聊天顶栏直接改对方显示的昵称（备注）。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
// 昵称就是神经链接里的「备注」，只改聊天里显示的名字，角色本名和提示词不变（见 utils/characterRemark.ts）。
import React, { useEffect, useState } from 'react';
import Modal from '../os/Modal';
import type { CharacterProfile } from '../../types';
import { characterRemark } from '../../utils/characterRemark';

interface Props {
    isOpen: boolean;
    char: Pick<CharacterProfile, 'id' | 'name' | 'description' | 'chatShowRemark'>;
    onSave: (updates: Pick<CharacterProfile, 'description' | 'chatShowRemark'>) => void;
    onClose: () => void;
}

const ChatNicknameEditor: React.FC<Props> = ({ isOpen, char, onSave, onClose }) => {
    const [value, setValue] = useState('');
    useEffect(() => { if (isOpen) setValue(char.chatShowRemark ? characterRemark(char.description) : ''); }, [isOpen, char.id]);

    const submit = () => {
        const next = value.trim();
        onSave(next ? { description: next, chatShowRemark: true } : { description: char.description, chatShowRemark: false });
        onClose();
    };

    return (
        <Modal isOpen={isOpen} title="聊天里的昵称" onClose={onClose}
            footer={<div className="flex gap-2 w-full">
                <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-600 font-bold text-sm">取消</button>
                <button onClick={submit} className="flex-1 py-2.5 rounded-xl bg-primary text-white font-bold text-sm">保存</button>
            </div>}>
            <input autoFocus value={value} onChange={e => setValue(e.target.value)} maxLength={30}
                onKeyDown={e => { if (e.key === 'Enter') submit(); }}
                placeholder={char.name}
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2.5 text-[15px] text-slate-800 outline-none focus:border-primary" />
            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">只改聊天顶栏显示的名字，{char.name} 的本名不变。留空就换回本名。</p>
        </Modal>
    );
};

export default ChatNicknameEditor;
