import { eq } from 'drizzle-orm'
import { db } from './database.js'
import { empreendimentos } from './schema.js'
import type { EmpreendimentoRepository } from '../domain/repository.js'
import type {
  Empreendimento,
  CreateEmpreendimentoDTO,
  UpdateEmpreendimentoDTO,
} from '../domain/empreendimento.js'

export class DrizzleEmpreendimentoRepository implements EmpreendimentoRepository {
  async findAll(): Promise<Empreendimento[]> {
    const rows = await db
      .select()
      .from(empreendimentos)
      .orderBy(empreendimentos.criadoEm)

    return rows as Empreendimento[]
  }

  async findById(id: number): Promise<Empreendimento | null> {
    const [row] = await db
      .select()
      .from(empreendimentos)
      .where(eq(empreendimentos.id, id))

    return (row as Empreendimento) ?? null
  }

  async create(data: CreateEmpreendimentoDTO): Promise<Empreendimento> {
    const [row] = await db
      .insert(empreendimentos)
      .values(data)
      .returning()

    return row as Empreendimento
  }

  async update(id: number, data: UpdateEmpreendimentoDTO): Promise<Empreendimento | null> {
    const [row] = await db
      .update(empreendimentos)
      .set({ ...data, atualizadoEm: new Date() })
      .where(eq(empreendimentos.id, id))
      .returning()

    return (row as Empreendimento) ?? null
  }

  async delete(id: number): Promise<boolean> {
    const result = await db
      .delete(empreendimentos)
      .where(eq(empreendimentos.id, id))
      .returning({ id: empreendimentos.id })

    return result.length > 0
  }
}
