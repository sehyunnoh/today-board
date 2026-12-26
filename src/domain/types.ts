export interface Item {
  id: string;
  name: string;
  archived?: boolean;
  children: Item[];
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  archived?: boolean;
  items: Item[];
}

/** 연간 계획 하나. 매일 초기화되는 항목과 달리 done은 계속 유지된다. */
export interface Plan {
  id: string;
  year: number;
  title: string;
  /** 정해진 달이 있으면 1~12, 연중 계획이면 없다. */
  month?: number;
  done?: boolean;
}

export interface BoardList {
  version: 1;
  updatedAt: string;
  categories: Category[];
  /** 옛 목록 파일에는 없을 수 있다. */
  plans?: Plan[];
}

/** 하루치 체크 기록. doneCategories/total은 통계용 스냅샷이다. */
export interface DayLog {
  checked: string[];
  doneCategories: string[];
  total: number;
  /**
   * 항목 id → 마지막으로 체크/해제한 시각(epoch ms).
   * 두 기기의 기록을 합칠 때 항목마다 더 나중에 바뀐 쪽을 따른다. (해제도 전달된다)
   * 옛 기록에는 없을 수 있다.
   */
  marks?: Record<string, number>;
}
