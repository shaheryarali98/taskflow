'use client';

import { useState, useRef, useCallback } from 'react';
import { Task } from '../lib/types';
import { isOverdue } from '../hooks/useTasks';
import styles from './TaskCard.module.css';

function escapeHtml(str: string) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatDate(d: string) {
  if (!d) return '';
  const [, m, day] = d.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[+m - 1]} ${+day}`;
}

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
  onDragStart: (id: string) => void;
  onDragOver: (id: string) => void;
  onDrop: (id: string) => void;
  onDragEnd: () => void;
  isDragOver: boolean;
}

export default function TaskCard({
  task, onToggle, onDelete, onEdit,
  onDragStart, onDragOver, onDrop, onDragEnd, isDragOver,
}: Props) {
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState(task.title);
  const inputRef = useRef<HTMLInputElement>(null);
  const overdue = isOverdue(task);

  const startEdit = () => {
    setEditVal(task.title);
    setEditing(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const commitEdit = useCallback(() => {
    if (editVal.trim()) onEdit(task.id, editVal);
    setEditing(false);
  }, [editVal, onEdit, task.id]);

  const prioLabel: Record<string, string> = { high: 'High', med: 'Medium', low: 'Low', none: '' };
  const prioClass: Record<string, string> = { high: styles.prioHigh, med: styles.prioMed, low: styles.prioLow, none: '' };

  return (
    <div
      className={[
        styles.card,
        task.priority !== 'none' ? styles[`prio_${task.priority}`] : '',
        task.completed ? styles.done : '',
        isDragOver ? styles.dragOver : '',
      ].join(' ')}
      draggable
      data-id={task.id}
      onDragStart={() => onDragStart(task.id)}
      onDragOver={e => { e.preventDefault(); onDragOver(task.id); }}
      onDrop={e => { e.preventDefault(); onDrop(task.id); }}
      onDragEnd={onDragEnd}
    >
      {/* Drag handle */}
      <span className={styles.handle} aria-hidden>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="9" cy="5" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="9" cy="19" r="1.4"/>
          <circle cx="15" cy="5" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="15" cy="19" r="1.4"/>
        </svg>
      </span>

      {/* Checkbox */}
      <button
        className={[styles.check, task.completed ? styles.checked : ''].join(' ')}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {task.completed && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        )}
      </button>

      {/* Body */}
      <div className={styles.body}>
        {editing ? (
          <input
            ref={inputRef}
            className={styles.editInput}
            value={editVal}
            onChange={e => setEditVal(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={e => {
              if (e.key === 'Enter') commitEdit();
              if (e.key === 'Escape') setEditing(false);
            }}
          />
        ) : (
          <span
            className={styles.title}
            dangerouslySetInnerHTML={{ __html: escapeHtml(task.title) }}
            onDoubleClick={startEdit}
          />
        )}

        <div className={styles.meta}>
          {task.priority !== 'none' && (
            <span className={[styles.badge, prioClass[task.priority]].join(' ')}>
              {prioLabel[task.priority]}
            </span>
          )}
          {task.category && (
            <span className={styles.tag}>{task.category}</span>
          )}
          {task.dueDate && (
            <span className={[styles.dueDate, overdue ? styles.overdue : ''].join(' ')}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              {overdue ? 'Overdue · ' : ''}{formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <button className={[styles.actBtn, styles.edit].join(' ')} onClick={startEdit} title="Edit task">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
        </button>
        <button className={[styles.actBtn, styles.del].join(' ')} onClick={() => onDelete(task.id)} title="Delete task">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            <path d="M10 11v6"/><path d="M14 11v6"/>
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
