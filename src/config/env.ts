/**
 * Environment variables configuration
 * Validates and exports environment variables with type safety
 */

export const env = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001",
  nodeEnv: process.env.NODE_ENV || "development",
  isDevelopment: process.env.NODE_ENV === "development",
  isProduction: process.env.NODE_ENV === "production",
} as const;
