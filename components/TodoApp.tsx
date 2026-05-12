'use client';

import { useState, useCallback } from 'react';
import { useTasks } from '../hooks/useTasks';
import { useTheme } from '../hooks/useTheme';
import AddTask from './AddTask';
import StatsBar from './StatsBar';
import Toolbar from './Toolbar';
import TaskCard from './TaskCard';
import ToastContainer, { notify } from './Toast';
import styles from './TodoApp.module.css';

export default function TodoApp() {
  const {
    visibleTasks, stats, filter, setFilter,
    sortBy, setSortBy, search, setSearch, mounted,
    addTask, toggleTask, deleteTask, editTask, clearCompleted, reorderTasks,
  } = useTasks();

  const { dark, toggle } = useTheme();
  const [dragOver, setDragOver] = useState<string | null>(null);
  const [dragSrc, setDragSrc] = useState<string | null>(null);

  const handleDelete = useCallback((id: string) => {
    deleteTask(id);
    notify('Task deleted');
  }, [deleteTask]);

  const handleToggle = useCallback((id: string) => {
    const task = visibleTasks.find(t => t.id === id);
    toggleTask(id);
    notify(task?.completed ? 'Task reopened' : 'Task completed! 🎉', task?.completed ? '' : 'success');
  }, [toggleTask, visibleTasks]);

  const handleClear = () => {
    if (stats.done > 0) {
      clearCompleted();
      notify(`Cleared ${stats.done} completed task${stats.done > 1 ? 's' : ''}`, 'success');
    } else {
      notify('No completed tasks to clear', 'error');
    }
  };

  if (!mounted) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 11 12 14 22 4"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
          </div>
          <h1 className={styles.logoText}>Task<span>Flow</span></h1>
        </div>
        <button className={styles.themeBtn} onClick={toggle} aria-label="Toggle theme" title="Toggle dark mode">
          {dark ? (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          ) : (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </button>
      </header>

      {/* Stats + Progress */}
      <StatsBar {...stats} />

      {/* Add Task */}
      <AddTask onAdd={addTask} onToast={notify} />

      {/* Toolbar */}
      <div className={styles.gap} />
      <Toolbar
        filter={filter} setFilter={setFilter}
        sortBy={sortBy} setSortBy={setSortBy}
        search={search} setSearch={setSearch}
      />
      <div className={styles.gap} />

      {/* Task List */}
      {visibleTasks.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
              <rect x="9" y="3" width="6" height="4" rx="2"/>
            </svg>
          </div>
          <h3 className={styles.emptyTitle}>
            {filter === 'all' && !search ? 'No tasks yet!' : 'No tasks match'}
          </h3>
          <p className={styles.emptyText}>
            {filter === 'all' && !search ? 'Add your first task above to get started.' : 'Try a different search or filter.'}
          </p>
        </div>
      ) : (
        <div className={styles.taskList}>
          {visibleTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={(id, title) => { editTask(id, title); notify('Task updated'); }}
              onDragStart={id => { setDragSrc(id); }}
              onDragOver={id => { if (id !== dragSrc) setDragOver(id); }}
              onDrop={id => { if (dragSrc) reorderTasks(dragSrc, id); setDragOver(null); setDragSrc(null); }}
              onDragEnd={() => { setDragOver(null); setDragSrc(null); }}
              isDragOver={dragOver === task.id}
            />
          ))}
        </div>
      )}

      {/* Footer */}
      <div className={styles.footer}>
        <span className={styles.remaining}>
          <strong>{stats.active}</strong> task{stats.active !== 1 ? 's' : ''} remaining
        </span>
        <button className={styles.clearBtn} onClick={handleClear}>
          Clear Completed
        </button>
      </div>

      <ToastContainer />
    </div>
  );
}
