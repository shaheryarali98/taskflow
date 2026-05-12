'use client';

import { useState, useRef } from 'react';
import { Priority } from '../lib/types';
import styles from './AddTask.module.css';

const CATEGORIES = ['', 'Work', 'Personal', 'Shopping', 'Health', 'Learning', 'Finance'];

interface Props {
  onAdd: (title: string, priority: Priority, category: string, dueDate: string) => void;
  onToast: (msg: string, type?: string) => void;
}

export default function AddTask({ onAdd, onToast }: Props) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('none');
  const [category, setCategory] = useState('');
  const [dueDate, setDueDate] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const submit = () => {
    if (!title.trim()) { onToast('Please enter a task title', 'error'); inputRef.current?.focus(); return; }
    onAdd(title.trim(), priority, category, dueDate);
    setTitle(''); setPriority('none'); setCategory(''); setDueDate('');
    inputRef.current?.focus();
    onToast('Task added!', 'success');
  };

  return (
    <div className={styles.panel}>
      <div className={styles.mainRow}>
        <input
          ref={inputRef}
          className={styles.mainInput}
          type="text"
          placeholder="What needs to be done? Press Enter to add…"
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && submit()}
          autoComplete="off"
        />
        <button className={styles.addBtn} onClick={submit}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Task
        </button>
      </div>

      <div className={styles.extraFields}>
        <div className={styles.fieldWrap}>
          <label className={styles.fieldLabel}>Priority</label>
          <select className={styles.select} value={priority} onChange={e => setPriority(e.target.value as Priority)}>
            <option value="none">No priority</option>
            <option value="low">🟢 Low</option>
            <option value="med">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
        </div>
        <div className={styles.fieldWrap}>
          <label className={styles.fieldLabel}>Category</label>
          <select className={styles.select} value={category} onChange={e => setCategory(e.target.value)}>
            {CATEGORIES.map(c => (
              <option key={c} value={c}>{c || 'No category'}</option>
            ))}
          </select>
        </div>
        <div className={styles.fieldWrap}>
          <label className={styles.fieldLabel}>Due Date</label>
          <input
            className={styles.select}
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
