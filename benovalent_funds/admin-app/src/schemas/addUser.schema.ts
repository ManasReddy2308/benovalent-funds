import { z } from "zod";

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const onlyLetters = /^[A-Za-z\s]+$/;

export const addUserSchema = z
  .object({
    // roleType is forced internally
    roleType: z.literal("USER"),

    salutation: z.string().min(1),

    fullName: z.string().min(1).regex(onlyLetters),

    relation: z.string().min(1),

    guardianName: z.string().min(1).regex(onlyLetters),

    dob: z.string().min(1),

    age: z.number().min(18),

    gender: z.string().min(1),

    profession: z.string().min(1).regex(onlyLetters),

    education: z.string().min(1).regex(onlyLetters),

    educationType: z.string().min(1),

    grade: z.string().min(1),

    maritalStatus: z.string().min(1),

    aadhaar: z.string().regex(/^\d{12}$/),

    personalId: z.string().length(6),

    mobile: z.string().regex(/^\d{10}$/),

    email: z.string().email(),

    address: z.string().min(5),

    password: z.string().regex(passwordRegex),

    confirmPassword: z.string(),

    photo: z.any(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type AddUserFormData = z.infer<typeof addUserSchema>;
