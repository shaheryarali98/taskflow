'use client';

import { useState, useEffect, useCallback } from 'react';
import { Task, Filter, SortBy, Priority } from '../lib/types';

const STORAGE_KEY = 'taskflow_tasks';

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function isOverdue(task: Task): boolean {
  if (!task.dueDate || task.completed) return false;
  return new Date(task.dueDate + 'T00:00:00') < new Date(new Date().toDateString());
}

const PRIORITY_ORDER: Record<Priority, number> = { high: 3, med: 2, low: 1, none: 0 };

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [sortBy, setSortBy] = useState<SortBy>('created');
  const [search, setSearch] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setTasks(JSON.parse(stored));
    } catch {
      // ignore parse errors
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, mounted]);

  const addTask = useCallback((
    title: string,
    priority: Priority,
    category: string,
    dueDate: string
  ) => {
    const task: Task = {
      id: uid(),
      title: title.trim(),
      completed: false,
      priority,
      category,
      dueDate,
      createdAt: Date.now(),
    };
    setTasks(prev => [task, ...prev]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const editTask = useCallback((id: string, title: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, title: title.trim() || t.title } : t));
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks(prev => prev.filter(t => !t.completed));
  }, []);

  const reorderTasks = useCallback((fromId: string, toId: string) => {
    setTasks(prev => {
      const arr = [...prev];
      const fromIdx = arr.findIndex(t => t.id === fromId);
      const toIdx = arr.findIndex(t => t.id === toId);
      if (fromIdx < 0 || toIdx < 0) return prev;
      const [moved] = arr.splice(fromIdx, 1);
      arr.splice(toIdx, 0, moved);
      return arr;
    });
  }, []);

  const visibleTasks = tasks
    .filter(t => {
      const matchSearch = !search ||
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase());
      if (!matchSearch) return false;
      if (filter === 'active') return !t.completed;
      if (filter === 'completed') return t.completed;
      if (filter === 'high') return t.priority === 'high';
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'oldest') return a.createdAt - b.createdAt;
      if (sortBy === 'priority') return PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority];
      if (sortBy === 'due') {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }
      if (sortBy === 'alpha') return a.title.localeCompare(b.title);
      return b.createdAt - a.createdAt;
    });

  const stats = {
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    done: tasks.filter(t => t.completed).length,
    overdue: tasks.filter(isOverdue).length,
    pct: tasks.length ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) : 0,
  };

  return {
    tasks,
    visibleTasks,
    filter, setFilter,
    sortBy, setSortBy,
    search, setSearch,
    stats,
    mounted,
    addTask, toggleTask, deleteTask, editTask, clearCompleted, reorderTasks,
  };
}
