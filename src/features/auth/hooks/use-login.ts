import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authService } from "../services/auth.service";
import { useAuth } from "./use-auth";
import { useToast } from "@/hooks/use-toast";
import type { LoginRequest } from "@/types/api.types";

/**
 * Custom hook for login mutation
 */
export function useLogin() {
  const router = useRouter();
  const { setAuth } = useAuth();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (credentials: LoginRequest) => authService.login(credentials),
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      success("Login successful! Redirecting...");
      setTimeout(() => {
        router.push("/dashboard");
      }, 500);
    },
    onError: (err: Error) => {
      error(err.message || "Login failed. Please try again.");
    },
  });
}

/**
 * Custom hook for register mutation
 */
export function useRegister() {
  const router = useRouter();
  const { setAuth } = useAuth();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      success("Registration successful! Redirecting...");
      setTimeout(() => {
        router.push("/dashboard");
      }, 500);
    },
    onError: (err: Error) => {
      error(err.message || "Registration failed. Please try again.");
    },
  });
}

/**
 * Custom hook for logout
 */
export function useLogout() {
  const router = useRouter();
  const { logout } = useAuth();
  const { success } = useToast();

  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      logout();
      success("Logged out successfully");
      router.push("/login");
    },
  });
}
