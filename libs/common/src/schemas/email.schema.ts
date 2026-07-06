import { z } from 'zod';

export const emailField = z
  .email('valid email is required')
  .transform((v) => v.toLowerCase());
