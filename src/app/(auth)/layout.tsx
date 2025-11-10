"use client";

import { AuthGuard } from "@/features/auth/components/auth-guard";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard requireAuth={false}>
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted">
        {children}
      </div>
    </AuthGuard>
  );
}
