"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { TodoList } from "@/features/todos/components/todo-list";
import { TodoFiltersComponent } from "@/features/todos/components/todo-filters";
import { TodoForm } from "@/components/forms/todo-form";
import { useCreateTodo } from "@/features/todos/hooks/use-todos";
import type { TodoFilters } from "@/features/todos/types/todo.types";
import type { TodoFormData } from "@/lib/validations/todo.schema";

export default function TodosPage() {
  const [filters, setFilters] = useState<TodoFilters>({});
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const createTodo = useCreateTodo();

  const handleCreateTodo = (data: TodoFormData) => {
    createTodo.mutate(data, {
      onSuccess: () => {
        setCreateDialogOpen(false);
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Todos</h1>
          <p className="text-muted-foreground">Manage your tasks and track progress</p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Todo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Todo</DialogTitle>
              <DialogDescription>Add a new task to your todo list</DialogDescription>
            </DialogHeader>
            <TodoForm onSubmit={handleCreateTodo} isLoading={createTodo.isPending} />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Filter and search your todos</CardDescription>
        </CardHeader>
        <CardContent>
          <TodoFiltersComponent filters={filters} onFilterChange={setFilters} />
        </CardContent>
      </Card>

      <TodoList filters={filters} />
    </div>
  );
}
