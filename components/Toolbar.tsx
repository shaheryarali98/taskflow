'use client';

import { Filter, SortBy } from '../lib/types';
import styles from './Toolbar.module.css';

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Done' },
  { value: 'high', label: '🔴 High' },
];

interface Props {
  filter: Filter;
  setFilter: (f: Filter) => void;
  sortBy: SortBy;
  setSortBy: (s: SortBy) => void;
  search: string;
  setSearch: (s: string) => void;
}

export default function Toolbar({ filter, setFilter, sortBy, setSortBy, search, setSearch }: Props) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.searchWrap}>
        <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search tasks…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className={styles.filterTabs}>
        {FILTERS.map(f => (
          <button
            key={f.value}
            className={[styles.tab, filter === f.value ? styles.active : ''].join(' ')}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <select
        className={styles.sortSelect}
        value={sortBy}
        onChange={e => setSortBy(e.target.value as SortBy)}
      >
        <option value="created">Sort: Newest</option>
        <option value="oldest">Sort: Oldest</option>
        <option value="priority">Sort: Priority</option>
        <option value="due">Sort: Due Date</option>
        <option value="alpha">Sort: A–Z</option>
      </select>
    </div>
  );
}
