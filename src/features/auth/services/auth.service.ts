import apiClient from "@/lib/api-client";
import type { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from "@/types/api.types";

/**
 * Authentication API service
 * Handles all auth-related API calls
 */
export const authService = {
  /**
   * Login user with credentials
   */
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    // Mock implementation - replace with real API call
    // const response = await apiClient.post<LoginResponse>("/auth/login", credentials);
    // return response.data;

    // Mock response for development
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (credentials.email === "admin@example.com" && credentials.password === "password123") {
      return {
        user: {
          id: "1",
          email: credentials.email,
          name: "Admin User",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
        },
        token: "mock_token_" + Date.now(),
      };
    }

    throw new Error("Invalid credentials");
  },

  /**
   * Register new user
   */
  register: async (data: RegisterRequest): Promise<RegisterResponse> => {
    // Mock implementation - replace with real API call
    // const response = await apiClient.post<RegisterResponse>("/auth/register", data);
    // return response.data;

    // Mock response for development
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (data.email === "existing@example.com") {
      throw new Error("Email already exists");
    }

    return {
      user: {
        id: Date.now().toString(),
        email: data.email,
        name: data.name,
      },
      token: "mock_token_" + Date.now(),
    };
  },

  /**
   * Logout user
   */
  logout: async (): Promise<void> => {
    // Mock implementation - replace with real API call
    // await apiClient.post("/auth/logout");

    await new Promise((resolve) => setTimeout(resolve, 500));
  },

  /**
   * Get current user profile
   */
  getCurrentUser: async (): Promise<LoginResponse["user"]> => {
    const response = await apiClient.get<LoginResponse["user"]>("/auth/me");
    return response.data;
  },

  /**
   * Refresh auth token
   */
  refreshToken: async (): Promise<{ token: string }> => {
    const response = await apiClient.post<{ token: string }>("/auth/refresh");
    return response.data;
  },
};
