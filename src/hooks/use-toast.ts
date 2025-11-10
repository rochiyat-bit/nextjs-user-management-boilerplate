import { toast as sonnerToast } from "sonner";

/**
 * Custom hook for showing toast notifications using Sonner
 */
export const useToast = () => {
  return {
    toast: sonnerToast,
    success: (message: string) => sonnerToast.success(message),
    error: (message: string) => sonnerToast.error(message),
    info: (message: string) => sonnerToast.info(message),
    warning: (message: string) => sonnerToast.warning(message),
  };
};
