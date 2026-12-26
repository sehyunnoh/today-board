import { describe, expect, it } from 'vitest';
import { TEST_LIST } from '../test/fixture';
import { addPlan, removePlan, updatePlan } from './edit';
import { plansOfYear } from './plan';

const now = new Date('2027-01-02T00:00:00Z');
const base = [
  { id: 'p_1', year: 2027, title: '연중' },
  { id: 'p_2', year: 2027, title: '7월', month: 7 },
  { id: 'p_3', year: 2027, title: '5월', month: 5 },
  { id: 'p_4', year: 2028, title: '다음 해' },
].reduce((l, p) => addPlan(l, p, now), TEST_LIST);

describe('연간 계획', () => {
  it('해당 연도만, 달 순서 다음에 연중 계획을 보여준다', () => {
    expect(plansOfYear(base, 2027).map((p) => p.id)).toEqual(['p_3', 'p_2', 'p_1']);
    expect(plansOfYear(TEST_LIST, 2027)).toEqual([]);
  });

  it('수정하면 updatedAt이 갱신되고 달 지정을 없앨 수 있다', () => {
    const next = updatePlan(base, 'p_3', { month: undefined, done: true }, new Date('2027-02-01T00:00:00Z'));
    expect(next.updatedAt).toBe('2027-02-01T00:00:00.000Z');
    expect(next.plans?.find((p) => p.id === 'p_3')).toMatchObject({ done: true, month: undefined });
    expect(next.categories).toEqual(base.categories);
  });

  it('삭제한다', () => {
    expect(plansOfYear(removePlan(base, 'p_2', now), 2027).map((p) => p.id)).toEqual(['p_3', 'p_1']);
  });
});
