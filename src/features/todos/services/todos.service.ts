import type { Todo, CreateTodoInput, TodoFilters } from "../types/todo.types";
import type { PaginatedResponse } from "@/types";

// Mock data for development
const mockTodos: Todo[] = [
  {
    id: "1",
    title: "Complete project documentation",
    description: "Write comprehensive documentation for the new features",
    status: "in_progress",
    priority: "high",
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString(),
    userId: "1",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Review pull requests",
    description: "Review and merge pending pull requests",
    status: "pending",
    priority: "medium",
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    userId: "1",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Update dependencies",
    description: "Update all project dependencies to latest versions",
    status: "completed",
    priority: "low",
    userId: "1",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// eslint-disable-next-line prefer-const
let todosStorage = [...mockTodos];

/**
 * Todos API service
 */
export const todosService = {
  /**
   * Get all todos with optional filters and pagination
   */
  getAll: async (filters?: TodoFilters): Promise<PaginatedResponse<Todo>> => {
    // Mock implementation - replace with real API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    let filteredTodos = [...todosStorage];

    // Apply filters
    if (filters?.status && filters.status !== "all") {
      filteredTodos = filteredTodos.filter((todo) => todo.status === filters.status);
    }

    if (filters?.priority && filters.priority !== "all") {
      filteredTodos = filteredTodos.filter((todo) => todo.priority === filters.priority);
    }

    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      filteredTodos = filteredTodos.filter(
        (todo) =>
          todo.title.toLowerCase().includes(searchLower) ||
          todo.description?.toLowerCase().includes(searchLower)
      );
    }

    // Apply sorting
    if (filters?.sortBy) {
      filteredTodos.sort((a, b) => {
        const aValue = a[filters.sortBy as keyof Todo];
        const bValue = b[filters.sortBy as keyof Todo];

        if (!aValue || !bValue) return 0;

        const comparison = aValue > bValue ? 1 : -1;
        return filters.sortOrder === "desc" ? -comparison : comparison;
      });
    }

    return {
      data: filteredTodos,
      pagination: {
        page: 1,
        limit: 50,
        total: filteredTodos.length,
        totalPages: 1,
      },
    };
  },

  /**
   * Get todo by ID
   */
  getById: async (id: string): Promise<Todo> => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const todo = todosStorage.find((t) => t.id === id);
    if (!todo) {
      throw new Error("Todo not found");
    }

    return todo;
  },

  /**
   * Create new todo
   */
  create: async (data: CreateTodoInput): Promise<Todo> => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const newTodo: Todo = {
      id: Date.now().toString(),
      ...data,
      dueDate: data.dueDate?.toISOString(),
      userId: "1",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    todosStorage.push(newTodo);
    return newTodo;
  },

  /**
   * Update existing todo
   */
  update: async (id: string, data: Partial<CreateTodoInput>): Promise<Todo> => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const index = todosStorage.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new Error("Todo not found");
    }

    const updatedTodo: Todo = {
      ...todosStorage[index],
      ...data,
      dueDate: data.dueDate?.toISOString() || todosStorage[index].dueDate,
      updatedAt: new Date().toISOString(),
    };

    todosStorage[index] = updatedTodo;
    return updatedTodo;
  },

  /**
   * Delete todo
   */
  delete: async (id: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const index = todosStorage.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new Error("Todo not found");
    }

    todosStorage.splice(index, 1);
  },
};
