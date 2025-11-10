"use client";

import { useAuth } from "@/features/auth/hooks/use-auth";
import { useTodos } from "@/features/todos/hooks/use-todos";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, ListTodo } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatRelativeTime } from "@/lib/utils";

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: todosData } = useTodos();

  const todos = todosData?.data || [];
  const totalTodos = todos.length;
  const completedTodos = todos.filter((t) => t.status === "completed").length;
  const pendingTodos = todos.filter((t) => t.status === "pending").length;
  const inProgressTodos = todos.filter((t) => t.status === "in_progress").length;

  const recentTodos = todos.slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name}!</h1>
        <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your tasks today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Todos</CardTitle>
            <ListTodo className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTodos}</div>
            <p className="text-xs text-muted-foreground">
              {inProgressTodos} in progress
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedTodos}</div>
            <p className="text-xs text-muted-foreground">
              {totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0}% completion rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingTodos}</div>
            <p className="text-xs text-muted-foreground">
              Need attention
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Todos */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Todos</CardTitle>
              <CardDescription>Your latest tasks and their status</CardDescription>
            </div>
            <Link href="/dashboard/todos">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {recentTodos.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No todos yet. Create your first one!</p>
              <Link href="/dashboard/todos">
                <Button className="mt-4">Create Todo</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {recentTodos.map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center justify-between border-b pb-4 last:border-0"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{todo.title}</h3>
                      <Badge
                        variant={
                          todo.status === "completed"
                            ? "default"
                            : todo.status === "in_progress"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {todo.status.replace("_", " ")}
                      </Badge>
                      <Badge
                        variant={
                          todo.priority === "high"
                            ? "destructive"
                            : todo.priority === "medium"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {todo.priority}
                      </Badge>
                    </div>
                    {todo.description && (
                      <p className="text-sm text-muted-foreground mt-1">{todo.description}</p>
                    )}
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatRelativeTime(todo.createdAt)}
                    </p>
                  </div>
                  <Link href={`/dashboard/todos/${todo.id}`}>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
