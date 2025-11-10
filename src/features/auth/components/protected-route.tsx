"use client";

import { useAuth } from "../hooks/use-auth";
import { redirect } from "next/navigation";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * Higher-order component to protect routes
 * Can be used to wrap page components
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    redirect("/login");
  }

  return <>{children}</>;
}
