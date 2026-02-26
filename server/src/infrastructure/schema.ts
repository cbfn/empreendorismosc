import {
  pgTable,
  serial,
  varchar,
  timestamp,
} from 'drizzle-orm/pg-core'

export const empreendimentos = pgTable('empreendimentos', {
  id: serial('id').primaryKey(),
  nome: varchar('nome', { length: 255 }).notNull(),
  empreendedor: varchar('empreendedor', { length: 255 }).notNull(),
  municipio: varchar('municipio', { length: 255 }).notNull(),
  segmento: varchar('segmento', { length: 50 }).notNull(),
  contato: varchar('contato', { length: 255 }).notNull(),
  status: varchar('status', { length: 10 }).notNull().default('ativo'),
  criadoEm: timestamp('criado_em').defaultNow().notNull(),
  atualizadoEm: timestamp('atualizado_em').defaultNow().notNull(),
})
