// 自用二改：把交际圈的人升级成可以私聊的正式角色（交际圈 App 和好友页共用）。原作 SullyOS，非商用。
import type { CharacterProfile, UserProfile, Worldbook } from '../types';
import { toMountedWorldbook } from './worldbook';
import { buildFriendLifelogBook } from './lifeEvents';
import { circlePersonContent, circleWorldbookId, getSocialCircle, saveSocialCircle, type CirclePerson } from './socialCircle';

export interface PromoteDeps {
    addCharacter: () => Promise<CharacterProfile>;
    updateCharacter: (id: string, updates: Partial<CharacterProfile>) => void;
    addWorldbook: (wb: Worldbook) => Promise<void>;
}

/** 新建正式角色并挂好交际圈、和主角一起经历过的事；返回新角色 id。 */
export async function promoteCirclePerson(p: CirclePerson, owner: CharacterProfile, user: UserProfile, deps: PromoteDeps): Promise<string> {
    const created = await deps.addCharacter();
    const ownerBooks = (owner.mountedWorldbooks || []).filter(b => b.id.startsWith('circle-') && b.id !== circleWorldbookId(p.id));
    const ownerSelf = { ...toMountedWorldbook({
        id: `circle-owner-${owner.id}-${p.id}`, title: owner.name, category: `交际圈 · ${p.name}`,
        content: `${owner.name}是${p.name}的${p.relation || '朋友'}（${p.name}在${owner.name}交际圈里的身份是「${p.relation || '朋友'}」）。${user.name}是${owner.name}在网上谈恋爱的对象，两人是远距离，没有见过面；${p.name}是通过${owner.name}才认识${user.name}的。`,
        constant: true, createdAt: Date.now(), updatedAt: Date.now(),
    }) };
    // 他和主角一起经历过的事（日常里碰到的那些），升级后私聊也记得
    const sharedLife = await buildFriendLifelogBook(p, owner, created.id);
    if (sharedLife) await deps.addWorldbook(sharedLife);
    deps.updateCharacter(created.id, {
        name: p.name,
        ...(p.avatar ? { avatar: p.avatar } : {}),
        description: circlePersonContent(p, owner.name, user.name),
        systemPrompt: `你是${p.name}。${[p.personality && `性格：${p.personality}`, p.speakingStyle && `说话方式：${p.speakingStyle}`, p.background && `背景：${p.background}`, p.relationToUser && `你和${user.name}的关系：${p.relationToUser}`].filter(Boolean).join('\n')}`,
        mountedWorldbooks: [ownerSelf, ...ownerBooks, ...(sharedLife ? [toMountedWorldbook(sharedLife)] : [])],
    });
    await saveSocialCircle(getSocialCircle().map(x => x.id === p.id ? { ...x, promotedCharId: created.id, promotedAt: Date.now(), updatedAt: Date.now() } : x));
    return created.id;
}
