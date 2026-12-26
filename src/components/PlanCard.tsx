import { useState } from 'react';
import type { Plan } from '../domain/types';
import EditTools from './EditTools';
import styles from './PlanCard.module.css';

interface Props {
  year: number;
  plans: Plan[];
  editing: boolean;
  onToggle: (plan: Plan) => void;
  onAdd: () => void;
  onEdit: (plan: Plan) => void;
  onDelete: (plan: Plan) => void;
}

const CLOSED_KEY = 'today-board:plan-closed';

/** 연간 계획. 접은 상태는 이 기기에만 기억한다. */
export default function PlanCard({ year, plans, editing, onToggle, onAdd, onEdit, onDelete }: Props) {
  const [open, setOpen] = useState(() => localStorage.getItem(CLOSED_KEY) !== '1');
  const showBody = open || editing;
  const done = plans.filter((p) => p.done).length;

  const toggleOpen = () => {
    localStorage.setItem(CLOSED_KEY, open ? '1' : '0');
    setOpen(!open);
  };

  return (
    <section className={styles.card} aria-label={`${year}년 계획`}>
      <button type="button" className={styles.head} aria-expanded={showBody} onClick={toggleOpen} disabled={editing}>
        <span className={styles.emoji} aria-hidden="true">
          🗓️
        </span>
        <span>{year} 계획</span>
        <span className={styles.count}>
          {done}/{plans.length} 달성
        </span>
        <span className={`${styles.chev} ${showBody ? styles.open : ''}`} aria-hidden="true">
          ›
        </span>
      </button>
      {showBody && (
        <div className={styles.body}>
          <ul className={styles.list}>
            {plans.map((p) => (
              <li key={p.id} className={styles.row}>
                <button type="button" className={styles.item} aria-pressed={!!p.done} onClick={() => onToggle(p)}>
                  <span className={styles.check} aria-hidden="true">
                    {p.done ? '✓' : ''}
                  </span>
                  <span className={p.done ? styles.doneText : undefined}>{p.title}</span>
                  <span className={styles.when}>{p.month ? `${p.month}월` : '연중'}</span>
                </button>
                {editing && <EditTools name={p.title} onEdit={() => onEdit(p)} onDelete={() => onDelete(p)} />}
              </li>
            ))}
          </ul>
          {plans.length === 0 && !editing && <p className={styles.empty}>“편집”을 누르면 계획을 추가할 수 있어요.</p>}
          {editing && (
            <button type="button" className={styles.add} onClick={onAdd}>
              ＋ 계획 추가
            </button>
          )}
        </div>
      )}
    </section>
  );
}
