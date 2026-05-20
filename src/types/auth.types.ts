import { z } from 'zod';

export const TokenSchema = z.object({
  token: z.string(),
});

export const RegisterRequestSchema = z.object({
  email: z.string().email('Valid email required'),
  password: z.string().min(1, 'Password is required'),
  name: z.string().min(1, 'Name is required'),
});

export const LoginRequestSchema = z.object({
  email: z.string().email('Valid email required'),
  password: z.string().min(1, 'Password is required'),
});

export const AuthUserSchema = z.object({
  email: z.string().email(),
  name: z.string(),
});

export type Token = z.infer<typeof TokenSchema>;
export type RegisterRequest = z.infer<typeof RegisterRequestSchema>;
export type LoginRequest = z.infer<typeof LoginRequestSchema>;
export type AuthUser = z.infer<typeof AuthUserSchema>;
