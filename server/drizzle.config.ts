import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  schema: './src/infrastructure/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL || 'postgresql://empreendedorismo:empreendedorismo@localhost:5432/empreendedorismo',
  },
})
