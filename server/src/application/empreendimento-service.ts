import type { EmpreendimentoRepository } from '../domain/repository.js'
import {
  createEmpreendimentoSchema,
  updateEmpreendimentoSchema,
  type CreateEmpreendimentoDTO,
  type UpdateEmpreendimentoDTO,
} from '../domain/empreendimento.js'

export class EmpreendimentoService {
  constructor(private readonly repository: EmpreendimentoRepository) {}

  async list() {
    return this.repository.findAll()
  }

  async getById(id: number) {
    const empreendimento = await this.repository.findById(id)
    if (!empreendimento) {
      throw new Error('Empreendimento não encontrado')
    }
    return empreendimento
  }

  async create(data: CreateEmpreendimentoDTO) {
    const parsed = createEmpreendimentoSchema.parse(data)
    return this.repository.create(parsed)
  }

  async update(id: number, data: UpdateEmpreendimentoDTO) {
    const parsed = updateEmpreendimentoSchema.parse(data)
    const updated = await this.repository.update(id, parsed)
    if (!updated) {
      throw new Error('Empreendimento não encontrado')
    }
    return updated
  }

  async delete(id: number) {
    const deleted = await this.repository.delete(id)
    if (!deleted) {
      throw new Error('Empreendimento não encontrado')
    }
  }
}
