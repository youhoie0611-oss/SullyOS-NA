// 自用二改：交际圈、朋友群、生活纪录的纯函数测试
import { describe, expect, it, vi } from 'vitest';
vi.mock('./db', () => ({ DB: { getAsset: vi.fn(async () => null), saveAsset: vi.fn(async () => {}) } }));
import { circlePersonContent, circleWorldbook, pickCircleEncounter, saveSocialCircle, circleFeedPrompt, type CirclePerson } from './socialCircle';
import { parseFriendGroupReply } from './friendGroupChat';
import { parseLifeEventSections } from './lifeEvents';

const person = (over: Partial<CirclePerson> = {}): CirclePerson => ({
    id: 'p1', ownerCharId: 'c1', name: '민수', relation: '好兄弟', closeness: 'close', brief: '篮球社的', handle: 'minsu_0412',
    personality: '嘴贫讲义气', createdAt: 1, updatedAt: 1, ...over,
});

describe('交际圈', () => {
    it('亲近的人常驻并写进细节，普通的人按名字和网名触发', () => {
        const close = circleWorldbook(person(), '준호', '小盧');
        expect(close.constant).toBe(true);
        expect(close.content).toContain('性格：嘴贫讲义气');
        const normal = circleWorldbook(person({ closeness: 'normal' }), '준호', '小盧');
        expect(normal.constant).toBe(false);
        expect(normal.key).toEqual(['민수', 'minsu_0412']);
        expect(circlePersonContent(person({ closeness: 'normal' }), '준호', '小盧')).not.toContain('性格');
    });

    it('日程里点名的人优先遇到，没点名时按概率', async () => {
        await saveSocialCircle([person(), person({ id: 'p2', name: '지은', closeness: 'normal' })]);
        expect(pickCircleEncounter('c1', '放学后和지은去吃烤肉').map(p => p.name)).toEqual(['지은']);
        expect(pickCircleEncounter('c1', '一个人看书', () => 0.99)).toEqual([]);
        expect(circleFeedPrompt('c1')).toContain('minsu_0412');
        expect(circleFeedPrompt('other')).toBe('');
    });
});

describe('朋友群', () => {
    it('只认成员名字，续行接上一位，群外的人丢掉', () => {
        const lines = parseFriendGroupReply('준호: 今晚吃啥\n烤肉吧\n路人甲: 我也去\n민수：走起', ['준호', '민수']);
        expect(lines).toEqual([
            { speaker: '준호', text: '今晚吃啥' }, { speaker: '준호', text: '烤肉吧' }, { speaker: '민수', text: '走起' },
        ]);
    });
});

describe('生活纪录', () => {
    it('按五段拆开', () => {
        const raw = `=== 剧情 ===
[🍖] 准浩和民秀坐进烤肉店。
[😂] 「你又烤焦了」民秀说。

=== 约好的聊天 ===
준호: 放学吃烤肉？
민수: 走

=== 준호的发文 ===
今天的烤肉不错 #弘大

=== 朋友的发文 ===
민수: 又被嫌弃烤肉技术

=== 一句话纪录 ===
放学后准浩和民秀在弘大吃烤肉。`;
        const s = parseLifeEventSections(raw, '준호', ['민수']);
        expect(s.lines).toHaveLength(2);
        expect(s.chat).toEqual([{ speaker: '준호', text: '放学吃烤肉？' }, { speaker: '민수', text: '走' }]);
        expect(s.ownerPost).toBe('今天的烤肉不错 #弘大');
        expect(s.friendPost).toEqual({ speaker: '민수', text: '又被嫌弃烤肉技术' });
        expect(s.summary).toBe('放学后准浩和民秀在弘大吃烤肉。');
    });

    it('没按格式时整段当剧情', () => {
        const s = parseLifeEventSections('[🙂] 只写了剧情', '준호', ['민수']);
        expect(s.lines).toHaveLength(1);
        expect(s.chat).toEqual([]);
    });
});

import { parseStateChanges, stayedUpLate, charStateText } from './charState';
describe('角色近况', () => {
    it('读出约定、在忙、完成', () => {
        const c = parseStateChanges('约定: 敏俊 | 周六一起去看球\n在忙: 期末报告\n完成: 无');
        expect(c.promises).toEqual([{ with: '敏俊', text: '周六一起去看球' }]);
        expect(c.busy).toEqual(['期末报告']);
        expect(c.done).toEqual([]);
    });
    it('凌晨还在做事算熬夜，睡觉不算', () => {
        const base = { id: 'x', charId: 'c', date: '2026-12-19', generatedAt: 0 };
        expect(stayedUpLate({ ...base, slots: [{ startTime: '00:00', activity: '赶报告' }] } as any)).toBe(true);
        expect(stayedUpLate({ ...base, slots: [{ startTime: '00:00', activity: '睡觉' }] } as any)).toBe(false);
    });
    it('很累时告诉模型回得少、回得慢', () => {
        const t = charStateText({ name: '泰贤' }, { charId: 'c', promises: [], busy: [], condition: { lateNights: 3, updatedAt: 0 } });
        expect(t).toContain('回消息会变少');
    });
});

import { zonedTimeToEpoch } from './lifeEvents';
import { koreaCharTimezonePatch, koreaRealtimeMigrate } from './koreaDefaults';

describe('韩国默认值与时间', () => {
    it('首尔 19:00 换成正确的时间戳', () => {
        expect(new Date(zonedTimeToEpoch('2026-12-19', '19:00', 'Asia/Seoul')).toISOString()).toBe('2026-12-19T10:00:00.000Z');
    });
    it('只给没设过时区的角色补首尔', () => {
        expect(koreaCharTimezonePatch({})).toEqual({ customTimezoneEnabled: true, customTimezone: 'Asia/Seoul' });
        expect(koreaCharTimezonePatch({ customTimezoneEnabled: false })).toBeNull();
    });
    it('实时设置只迁一次', () => {
        const store = new Map<string, string>();
        const st = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); } };
        const a = koreaRealtimeMigrate({ weatherCity: 'Beijing', newsEnabled: false }, st);
        expect(a).toMatchObject({ weatherCity: 'Seoul', newsEnabled: true, weatherEnabled: true });
        const b = koreaRealtimeMigrate({ weatherCity: 'Busan', newsEnabled: false }, st);
        expect(b).toMatchObject({ weatherCity: 'Busan', newsEnabled: false });
    });
    it('睡觉的时段不会碰到人', () => {
        expect(pickCircleEncounter('nobody', '睡觉', () => 0)).toEqual([]);
    });
});

import { applyDelta, driftPair, parseAffinityChanges, affinityLabel } from './affinity';

describe('好感度', () => {
    it('解析关系变化，只认在场的人', () => {
        const r = parseAffinityChanges('지은 ~ 민준 | -12 | 为了小事吵架\n路人 ~ 민준 | +5 | x\n无', ['민준', '지은']);
        expect(r).toEqual([{ x: '지은', y: '민준', delta: -12, reason: '为了小事吵架' }]);
        expect(parseAffinityChanges('민준 ~ 서연 | +20 | 在一起了', ['민준', '서연'])[0].delta).toBe(20);
    });
    it('越接近上限越难涨，单次不超过 30', () => {
        expect(applyDelta(0, 10)).toBe(10);
        expect(applyDelta(90, 10)).toBeLessThan(92);
        expect(applyDelta(0, 80)).toBe(30);
        expect(applyDelta(-95, -20)).toBeGreaterThanOrEqual(-100);
    });
    it('每天往基准回落', () => {
        const p = { a: 'a', b: 'b', value: -50, baseline: 50, updatedAt: 0 };
        expect(driftPair(p, 5 * 86400_000).value).toBeGreaterThan(-50);
        expect(affinityLabel(-70)).toBe('闹翻了');
    });
});

import { pickMoments } from './lifeMoments';
import { catchUpCandidates } from './lifeCatchUp';
describe('生活片刻与补生活', () => {
    const sched = { date: '2030-05-01', generatedAt: 1, slots: [
        { startTime: '09:00', activity: '上课', emoji: '', description: '' },
        { startTime: '19:00', activity: '和同事聚餐', emoji: '', description: '和敏俊' },
        { startTime: '22:00', activity: '回家', emoji: '', description: '' },
        { startTime: '23:30', activity: '睡觉', emoji: '', description: '' },
    ] } as any;
    const char = { id: 'c1', customTimezoneEnabled: true, customTimezone: 'Asia/Seoul' };
    it('掷中的时段排在时段中间，睡觉时段不排', () => {
        const ms = pickMoments(char, sched, { now: Date.parse('2030-05-01T00:00:00Z'), random: () => 0.01 });
        expect(ms.length).toBeGreaterThan(0);
        expect(ms.every(m => m.activity !== '睡觉')).toBe(true);
        expect(ms.length).toBeLessThanOrEqual(3);
    });
    it('只补日程里写明跟谁在一起、已经过去的时段', () => {
        expect(catchUpCandidates(char, sched, ['敏俊'], new Date('2030-05-01T14:00:00Z'))).toEqual([1]);
    });
});

import { extractPlan, resolveDay } from './userPlans';
describe('记得你说过的事', () => {
    const now = new Date(2030, 4, 1); // 2030-05-01 周三
    it('认出时间和事件', () => {
        expect(extractPlan('我明天要考试好紧张', now)).toEqual({ text: '我明天要考试好紧张', due: '2030-05-02' });
        expect(extractPlan('今天好累', now)).toBeNull();
        expect(resolveDay('5月20号', now)).toBe('2030-05-20');
        expect(resolveDay('下周五', now)).toBe('2030-05-10');
    });
});
