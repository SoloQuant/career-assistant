import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'sqlite',
  schema: './server/database/schema.sqlite.ts',
  out: './server/database/migrations',
});
