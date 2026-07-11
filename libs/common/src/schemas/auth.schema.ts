import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

import { emailField } from './email.schema';

export const RegisterSchema = z.object({
  name: z.string().min(1, 'name is required'),
  email: emailField,
  password: z.string().min(8, 'password must be at least 8 characters'),
});

export class RegisterDto extends createZodDto(RegisterSchema.readonly()) {}

export const LoginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'password is required'),
});

export class LoginDto extends createZodDto(LoginSchema.readonly()) {}

// Response schemas

export const RegisterResponseSchema = z.object({
  message: z.string(),
  userId: z.uuid(),
});
export class RegisterResponseDto extends createZodDto(RegisterResponseSchema) {}

export const UserResponseSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.email(),
  role: z.string(),
});

export const LoginResponseSchema = z.object({
  message: z.string(),
  user: UserResponseSchema,
  accessToken: z.string(),
  refreshToken: z.string(),
});
export class LoginResponseDto extends createZodDto(LoginResponseSchema) {}

export const ProfileResponseSchema = UserResponseSchema;
export class ProfileResponseDto extends createZodDto(ProfileResponseSchema) {}
