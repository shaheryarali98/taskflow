'use client';

interface Props {
  total: number;
  active: number;
  done: number;
  overdue: number;
  pct: number;
}

import styles from './StatsBar.module.css';

export default function StatsBar({ total, active, done, overdue, pct }: Props) {
  return (
    <>
      <div className={styles.stats}>
        <div className={styles.card}>
          <div className={styles.label}>Total</div>
          <div className={styles.value}>{total}</div>
        </div>
        <div className={[styles.card, styles.accent].join(' ')}>
          <div className={styles.label}>Active</div>
          <div className={styles.value}>{active}</div>
        </div>
        <div className={[styles.card, styles.success].join(' ')}>
          <div className={styles.label}>Done</div>
          <div className={styles.value}>{done}</div>
        </div>
        <div className={[styles.card, styles.danger].join(' ')}>
          <div className={styles.label}>Overdue</div>
          <div className={styles.value}>{overdue}</div>
        </div>
      </div>

      <div className={styles.progressWrap}>
        <div className={styles.progressHeader}>
          <span>Overall Progress</span>
          <span>{pct}%</span>
        </div>
        <div className={styles.progressBg}>
          <div className={styles.progressFill} style={{ width: `${pct}%` }} />
        </div>
      </div>
    </>
  );
}
