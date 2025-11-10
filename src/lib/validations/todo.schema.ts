import { z } from "zod";

/**
 * Todo form validation schema
 */
export const todoSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must not exceed 100 characters"),
  description: z
    .string()
    .max(500, "Description must not exceed 500 characters")
    .optional(),
  status: z.enum(["pending", "in_progress", "completed"], {
    required_error: "Please select a status",
  }),
  priority: z.enum(["low", "medium", "high"], {
    required_error: "Please select a priority",
  }),
  dueDate: z.date().optional(),
});

export type TodoFormData = z.infer<typeof todoSchema>;

/**
 * Todo filter validation schema
 */
export const todoFilterSchema = z.object({
  status: z.enum(["all", "pending", "in_progress", "completed"]).optional(),
  priority: z.enum(["all", "low", "medium", "high"]).optional(),
  search: z.string().optional(),
  sortBy: z.enum(["createdAt", "updatedAt", "dueDate", "title"]).optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
});

export type TodoFilterData = z.infer<typeof todoFilterSchema>;
