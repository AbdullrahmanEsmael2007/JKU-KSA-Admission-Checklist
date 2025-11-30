export interface Link {
  label: string;
  url: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  links?: Link[];
  subtasks?: Task[];
  isCompleted?: boolean; // Optional because it will be managed by state, but useful for initial data
}

export interface Section {
  id: string;
  title: string;
  description?: string;
  tasks: Task[];
}

export interface ChecklistState {
  [taskId: string]: boolean;
}
