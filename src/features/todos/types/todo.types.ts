/**
 * Todo related types
 */

export type TodoStatus = "pending" | "in_progress" | "completed";
export type TodoPriority = "low" | "medium" | "high";

export interface Todo {
  id: string;
  title: string;
  description?: string;
  status: TodoStatus;
  priority: TodoPriority;
  dueDate?: Date | string;
  userId: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface CreateTodoInput {
  title: string;
  description?: string;
  status: TodoStatus;
  priority: TodoPriority;
  dueDate?: Date;
}

export interface UpdateTodoInput extends Partial<CreateTodoInput> {
  id: string;
}

export interface TodoFilters {
  status?: TodoStatus | "all";
  priority?: TodoPriority | "all";
  search?: string;
  sortBy?: "createdAt" | "updatedAt" | "dueDate" | "title";
  sortOrder?: "asc" | "desc";
}
