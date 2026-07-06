import { envSchema, type Env } from '../schemas/env.schema';

let cachedEnv: Env | null = null;

export function parseEnv(): Env {
  if (cachedEnv) return cachedEnv;

  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `  ${i.path.join('.')}: ${i.message}`)
      .join('\n');

    throw new Error(
      `Environment validation failed:\n${issues}\n\nCheck your .env file.`,
    );
  }

  cachedEnv = result.data;
  return cachedEnv;
}

export function getEnv(): Env {
  if (!cachedEnv) return parseEnv();
  return cachedEnv;
}
