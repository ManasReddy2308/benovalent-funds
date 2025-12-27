import { z } from "zod";

export const loginSchema = z.object({
  personalId: z
    .string()
    .regex(/^\d{6}$/, "Personal ID must be exactly 6 digits"),

  password: z.string().min(1, "Password is required"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
