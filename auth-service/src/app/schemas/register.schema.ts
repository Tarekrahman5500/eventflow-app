import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { emailField } from '@app/common';

export const RegisterSchema = z
  .object({
    name: z.string().min(1, 'name is required'),
    email: emailField,
    password: z.string().min(8, 'password must be at least 8 characters'),
  })
  .readonly();

export class RegisterDto extends createZodDto(RegisterSchema) {}

export const LoginSchema = z
  .object({
    email: emailField,
    password: z.string().min(1, 'password is required'),
  })
  .readonly();

export class LoginDto extends createZodDto(LoginSchema) {}
