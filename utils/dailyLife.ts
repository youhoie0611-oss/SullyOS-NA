// 自用二改：「日常」—— 主角在自己的城市照日程过生活，路上会碰到交际圈的人。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
// 远距离 / 网恋设定下取代「见面」：用户不在场，只能偷看主角今天过得怎样。
// 复用日程（DailySchedule）和日程小剧场（slot.theater）的数据与格式：
//   - 碰不到熟人的时段，直接走原版 generateSlotTheater（独处的私下小剧场）
//   - 碰到熟人的时段，用这里的提示词写一段「主角 × 交际圈的人」的戏，存回同一个 slot.theater
import type { CharacterProfile, DailySchedule, SlotTheater, UserProfile } from '../types';
import { ContextBuilder } from './context';
import { DB } from './db';
import { safeResponseJson, extractContent } from './safeApi';
import { generateSlotTheater } from './theaterGenerator';
import { injectMemoryPalace } from './memoryPalace/pipeline';
import { loadSocialCircle, pickCircleEncounter, type CirclePerson } from './socialCircle';
import { affinityText, encounterWeight, loadAffinity } from './affinity';
import { applyLifeEvent, LIFE_EVENT_OUTPUT_FORMAT, parseLifeEventSections, type LifeEventDeps } from './lifeEvents';

interface Api { baseUrl: string; apiKey: string; model: string }

function encounterPrompt(char: CharacterProfile, user: UserProfile, slotText: string, startTime: string, people: CirclePerson[]): string {
    const who = people.map(p => {
        const detail = [p.brief, p.closeness === 'close' && p.personality && `性格：${p.personality}`, p.closeness === 'close' && p.speakingStyle && `说话方式：${p.speakingStyle}`, p.relationToUser && `和${user.name}的关系：${p.relationToUser}`]
            .filter(Boolean).join('；');
        return `- ${p.name}（${char.name}的${p.relation || '朋友'}）${detail ? `：${detail}` : ''}`;
    }).join('\n');
    return `
## Task: 偷看「${char.name}」今天的生活片段

「${user.name}」和「${char.name}」是远距离恋爱，「${user.name}」不在「${char.name}」身边，现在是悄悄偷看 ta 自己过日子的样子。

**时间点**：${startTime}，「${char.name}」正在：${slotText}
**这个时段 ta 会碰到交际圈里的人**：
${who}
${affinityText(char, [char.name, ...people.map(p => p.name)]) ? `\n${affinityText(char, [char.name, ...people.map(p => p.name)])}\n（这段戏要照上面的关系现况来演：关系僵的会尴尬、冷淡或者趁机和好；关系好的自然亲近。）\n` : ''}
请以**第三人称·上帝视角**写一段这个时段真实发生的生活片段：「${char.name}」和上面的人碰面、相处、聊天，中间发生一件具体的小事（玩笑、八卦、小摩擦、帮忙、约下次……），最后有个收束。

### 铁律
1. 「${char.name}」不知道被偷看，不对镜头、不对「${user.name}」说话。「${user.name}」不在场，最多是 ta 脑子里闪过的念头、手机上的一条消息，或朋友随口问起。
2. 第三人称，用名字或 ta/他/她 指代。
3. 每个人保持自己的性格和说话方式，台词要像真的朋友之间那样自然；场景贴合 ta 所在的城市和当下的季节、时间。
4. 只写上面列出的熟人和路人，不要凭空加入新的重要角色。
5. 「${char.name}」和「${user.name}」的感情照角色卡的设定走：除非角色卡另有写，${char.name}不会在日常里跟别人暧昧、出轨或背叛${user.name}；朋友之间的感情线（例如朋友之间在一起）可以自然发生。

${LIFE_EVENT_OUTPUT_FORMAT(char.name, people.map(p => p.name))}`;
}

/** 生成（或返回缓存的）这个时段的生活片段。会碰到熟人的写相处的戏，否则走原版独处小剧场。 */
export async function generateDailyLifeScene(
    char: CharacterProfile,
    user: UserProfile,
    schedule: DailySchedule,
    slotIndex: number,
    api: Api,
    force = false,
    /** 传了才会把这件事分发到查手机、Spark、聊天记忆（生活纪录圆环） */
    deps?: LifeEventDeps,
): Promise<DailySchedule | null> {
    const slot = schedule.slots[slotIndex];
    if (!slot || slot.contractSourceId) return null;
    if (!force && slot.theater?.lines.length) return schedule;
    await loadSocialCircle();
    const slotText = [slot.activity, slot.location && `在${slot.location}`, slot.description].filter(Boolean).join('，');
    await loadAffinity();
    const people = pickCircleEncounter(char.id, slotText, Math.random, p => encounterWeight(char, p));
    if (!people.length) return generateSlotTheater(char, user, schedule, slotIndex, api, force);

    const recallChar = { ...char, memoryPalaceInjection: '', roomPlatesInjection: '' };
    try { await injectMemoryPalace(recallChar, undefined, `${slot.activity} ${people.map(p => p.name).join(' ')}`, user.name); } catch { /* 记忆宫殿失败不影响 */ }
    const messages = await ContextBuilder.buildCharacterRequest(
        { char: recallChar, user, includeDetailedMemories: true, scene: 'apps.scheduleTheater' },
        [{ role: 'user', content: encounterPrompt(char, user, slotText, slot.startTime, people) }],
    );
    const res = await fetch(`${api.baseUrl.replace(/\/+$/, '')}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${api.apiKey}` },
        body: JSON.stringify({ model: api.model, messages, temperature: 0.9, max_tokens: 4600 }),
        __sullyMeta: { appName: '日常', charId: char.id, charName: char.name, purpose: '日常片段' },
    } as RequestInit);
    if (!res.ok) return null;
    const data = await safeResponseJson(res, undefined, { fixedOutputLimit: true });
    const sections = parseLifeEventSections(extractContent(data), char.name, people.map(p => p.name));
    if (!sections.lines.length) return null;
    const theater: SlotTheater = { lines: sections.lines, mood: `和 ${people.map(p => p.name).join('、')}`, generatedAt: Date.now() };
    const updated: DailySchedule = { ...schedule, slots: schedule.slots.map((s, i) => i === slotIndex ? { ...s, theater } : s) };
    await DB.saveDailySchedule(updated);
    // 重看换版本时不再重复分发，免得查手机和 Spark 里出现同一件事的两个版本
    if (deps && !slot.theater?.lines.length) {
        try {
            await applyLifeEvent({ owner: char, user, people, sections, date: schedule.date, time: slot.startTime, activity: slot.activity, place: slot.location, deps });
        } catch (e) { console.warn('[日常] 分发生活纪录失败', e); }
    }
    return updated;
}
