"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useTodo, useUpdateTodo } from "@/features/todos/hooks/use-todos";
import { TodoForm } from "@/components/forms/todo-form";
import { Loading } from "@/components/shared/loading";
import type { TodoFormData } from "@/lib/validations/todo.schema";

export default function TodoDetailPage() {
  const params = useParams();
  const router = useRouter();
  const todoId = params.id as string;

  const { data: todo, isLoading } = useTodo(todoId);
  const updateTodo = useUpdateTodo();

  const handleUpdate = (data: TodoFormData) => {
    updateTodo.mutate(
      { id: todoId, data },
      {
        onSuccess: () => {
          router.push("/dashboard/todos");
        },
      }
    );
  };

  if (isLoading) {
    return <Loading />;
  }

  if (!todo) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Todo not found</p>
        <Button className="mt-4" onClick={() => router.push("/dashboard/todos")}>
          Back to Todos
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => router.push("/dashboard/todos")}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Todos
      </Button>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Edit Todo</h1>
        <p className="text-muted-foreground">Update your task details</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Todo Details</CardTitle>
          <CardDescription>Modify the information below to update your todo</CardDescription>
        </CardHeader>
        <CardContent>
          <TodoForm
            onSubmit={handleUpdate}
            defaultValues={todo}
            isLoading={updateTodo.isPending}
          />
        </CardContent>
      </Card>
    </div>
  );
}
