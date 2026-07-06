import { defineConfig } from 'drizzle-kit';


export default defineConfig({
  schema: './libs/database/src/entities',
  out: './libs/database/src/drizzle/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
