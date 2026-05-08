import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Enter a valid email address."),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(16, "Invalid reset token."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const transactionSchema = z.object({
  amount: z.number().min(0.01),
  type: z.enum(["INCOME", "EXPENSE", "TRANSFER"]),
  description: z.string().max(240).optional(),
  merchant: z.string().max(120).optional(),
  categoryId: z.string().optional(),
  transactionDate: z.string().optional(),
  currency: z.string().min(3).max(3).optional(),
  tags: z.array(z.string()).optional(),
  receiptUrl: z.string().url().optional(),
  isRecurring: z.boolean().optional(),
});

export const budgetSchema = z.object({
  name: z.string().min(2),
  amount: z.number().min(1),
  period: z.enum(["MONTHLY", "QUARTERLY", "YEARLY"]),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  categoryId: z.string().optional(),
});
