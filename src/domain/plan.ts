import type { BoardList, Plan } from './types';

/** 해당 연도의 계획. 달이 정해진 것을 달 순서로 먼저, 연중 계획은 뒤에 (같으면 추가한 순서). */
export function plansOfYear(list: BoardList, year: number): Plan[] {
  return (list.plans ?? []).filter((p) => p.year === year).sort((a, b) => (a.month ?? 13) - (b.month ?? 13));
}
