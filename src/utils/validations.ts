import { z } from "zod";

export const baseSchema = {
  name: z
    .string()
    .min(3, "Name must be at least 3 characters long")
    .regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"),

  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),

  phone: z
    .string()
    .regex(/^[0-9]+$/, "Please enter a valid phone number")
    .length(10, "Phone number must be 10 digits"),

  message: z
    .string()
    .min(10, "Message must be at least 10 characters long"),
};

export const contactSchema = z.object({
  fullName: baseSchema.name,
  email: baseSchema.email,
  phone: baseSchema.phone,
  subject: z.string().min(1, "Please select a subject"),
  message: baseSchema.message,
});

export const appointmentSchema = z.object({
  fullName: baseSchema.name,
  email: baseSchema.email,
  phone: baseSchema.phone,
  concern: z.string().min(1, "Concern is required"),
  notes: z.string().min(1, "Notes are required"),
  date: z
  .any()
  .refine((val) => val instanceof Date, {
    message: "Please select a date",
  }),
});

export const registerSchema = z.object({
  fullName: baseSchema.name,
  email: baseSchema.email,
  phone: baseSchema.phone,

  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Password must contain uppercase, lowercase and number"
    ),
});

export const subscribeSchema = z.object({
  email: baseSchema.email,
});

export const forgotPasswordSchema = z.object({
  phone: baseSchema.phone,
});

export const loginSchema = z.object({
  phone: baseSchema.phone,
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long"),
});

export const signupSchema = z
  .object({
    fullName: baseSchema.name,
    email: baseSchema.email,
    phone: baseSchema.phone,

    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain uppercase, lowercase and number"
      ),

    confirmPassword: z.string().min(1, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

  export const bulkOrderSchema = z.object({
    fullName: baseSchema.name,
    email: baseSchema.email,
    phone: baseSchema.phone,
    company: z.string().min(1, "Company name is required"),
    quantity: z.string().min(1, "Please select quantity"),
    requirements: z.string().optional(),
    date: z
      .any()
      .refine((val) => val instanceof Date, {
        message: "Please select a preferred date",
      }),
  });

  export const addressSchema = z.object({
    fullName: baseSchema.name,
    email: baseSchema.email,
    phone: baseSchema.phone,
  
    address: z.string().min(5, "Address is required"),
    landmark: z.string().min(3, "Landmark is required"),
  
    pincode: z
    .string()
    .min(1, "Pincode is required")
    .refine((val) => val.length === 6, {
      message: "Pincode must be 6 digits",
    }),
  
    city: z.string().min(1, "Please select city"),
    state: z.string().min(1, "State is required"),
  
    country: z.string(),
  });
  
export type AddressFormValues = z.infer<typeof addressSchema>;
export type BulkOrderFormValues = z.infer<typeof bulkOrderSchema>;
export type SignupFormValues = z.infer<typeof signupSchema>;
export type ContactFormValues = z.infer<typeof contactSchema>;
export type AppointmentFormValues = z.infer<typeof appointmentSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type SubscribeFormValues = z.infer<typeof subscribeSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;