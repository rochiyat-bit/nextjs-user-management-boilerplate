import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { todosService } from "../services/todos.service";
import { useToast } from "@/hooks/use-toast";
import type { TodoFilters, CreateTodoInput } from "../types/todo.types";

const TODOS_QUERY_KEY = ["todos"];

/**
 * Hook to fetch all todos
 */
export function useTodos(filters?: TodoFilters) {
  return useQuery({
    queryKey: [...TODOS_QUERY_KEY, filters],
    queryFn: () => todosService.getAll(filters),
  });
}

/**
 * Hook to fetch a single todo by ID
 */
export function useTodo(id: string) {
  return useQuery({
    queryKey: [...TODOS_QUERY_KEY, id],
    queryFn: () => todosService.getById(id),
    enabled: !!id,
  });
}

/**
 * Hook to create a new todo
 */
export function useCreateTodo() {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (data: CreateTodoInput) => todosService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODOS_QUERY_KEY });
      success("Todo created successfully");
    },
    onError: (err: Error) => {
      error(err.message || "Failed to create todo");
    },
  });
}

/**
 * Hook to update an existing todo
 */
export function useUpdateTodo() {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateTodoInput> }) =>
      todosService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODOS_QUERY_KEY });
      success("Todo updated successfully");
    },
    onError: (err: Error) => {
      error(err.message || "Failed to update todo");
    },
  });
}

/**
 * Hook to delete a todo
 */
export function useDeleteTodo() {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (id: string) => todosService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODOS_QUERY_KEY });
      success("Todo deleted successfully");
    },
    onError: (err: Error) => {
      error(err.message || "Failed to delete todo");
    },
  });
}
