export type Priority = 'none' | 'low' | 'med' | 'high';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  category: string;
  dueDate: string; // "YYYY-MM-DD" or ""
  createdAt: number;
}

export type Filter = 'all' | 'active' | 'completed' | 'high';
export type SortBy = 'created' | 'oldest' | 'priority' | 'due' | 'alpha';
