import z from "zod";

export type NewUser = {
  name: string;
  email: string;
  passwordHash: string;
};

export const RegisterUserSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z
    .string()
    .min(8)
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
