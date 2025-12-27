import { z } from "zod";

/* Strong password:
   - min 8 characters
   - at least 1 uppercase
   - at least 1 lowercase
   - at least 1 digit
   - at least 1 special character
*/
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

/* Only letters and spaces */
const onlyLetters = /^[A-Za-z\s]+$/;

export const registerSchema = z
  .object({
    roleType: z.enum(["USER", "ORG"]),

    salutation: z.string().min(1),

    fullName: z
      .string()
      .min(1, "Name is required")
      .regex(onlyLetters, "Name must contain only letters"),

    relation: z.string().min(1),

    guardianName: z
      .string()
      .min(1, "Father/Husband name is required")
      .regex(onlyLetters, "Only letters allowed"),

    dob: z.string().min(1, "Date of birth is required"),

    age: z.number().min(18, "Age must be at least 18"),

    gender: z.string().min(1),

    profession: z
      .string()
      .min(1)
      .regex(onlyLetters, "Only letters allowed"),

    education: z
      .string()
      .min(1)
      .regex(onlyLetters, "Only letters allowed"),

    educationType: z.string().min(1),

    grade: z.string().min(1),

    maritalStatus: z.string().min(1),

    /* Aadhaar: exactly 12 digits, numbers only */
    aadhaar: z
      .string()
      .regex(/^\d{12}$/, "Aadhaar must be exactly 12 digits"),

    personalId: z.string().length(6),

    /* Mobile: exactly 10 digits, numbers only */
    mobile: z
      .string()
      .regex(/^\d{10}$/, "Mobile number must be exactly 10 digits"),

    /* Proper email format */
    email: z.string().email("Invalid email format"),

    address: z.string().min(5, "Address is required"),

    /* Strong password */
    password: z
      .string()
      .regex(
        passwordRegex,
        "Password must have upper, lower, number & special character"
      ),

    confirmPassword: z.string().min(1, "Confirm password is required"),

    photo: z.any().optional(),
  })
  /* Password match */
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  })
  /* Photo mandatory only for USER */
  .refine((data) => data.roleType === "ORG" || data.photo, {
    path: ["photo"],
    message: "Profile photo is required for single user",
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
