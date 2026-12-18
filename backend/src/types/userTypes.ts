import z from "zod";

export type NewUser = {
  name: string;
  email: string;
  passwordHash: string;
};

export const RegisterUserSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/\d/, "Password must contain at least one number"),
});

export type RegisterNewUser = z.infer<typeof RegisterUserSchema>;

export const LoginUserSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export type LoginNewUser = z.infer<typeof LoginUserSchema>;

export type JwtPayload = {
  userId: string;
};
