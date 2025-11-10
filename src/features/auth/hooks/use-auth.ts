import { useAuthStore } from "../store/auth.store";

/**
 * Custom hook to access auth state and actions
 */
export function useAuth() {
  const { user, token, isAuthenticated, setAuth, clearAuth, updateUser } = useAuthStore();

  return {
    user,
    token,
    isAuthenticated,
    setAuth,
    logout: clearAuth,
    updateUser,
  };
}
