export type Priority = 'low' | 'medium' | 'high' | 'critical';

export interface TaskHistory {
  id: number;
  action: string;
  performed_by: {
    id: number;
    name: string;
  };
  created_at: string;
}

export interface TaskComment {
  id: number;
  user: {
    id: number;
    name: string;
  };
  comment: string;
  created_at: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: { value: string; label: string };
  priority: { value: Priority; label: string };
  due_date: string;
  assigned_to?: { id: number; name: string; email: string } | null;
  created_at: string;
  updated_at: string;
  history?: TaskHistory[];
  comments?: TaskComment[];
}

export interface TasksResponse {
  status: boolean;
  message: string;
  data: {
    links: { next: string | null; prev: string | null };
    meta: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
    tasks: Task[];
  };
}

export interface TasksData {
  links: { next: string | null; prev: string | null };
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
  tasks: Task[];
}