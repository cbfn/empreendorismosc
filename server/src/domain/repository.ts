import type {
  Empreendimento,
  CreateEmpreendimentoDTO,
  UpdateEmpreendimentoDTO,
} from './empreendimento.js'

export interface EmpreendimentoRepository {
  findAll(): Promise<Empreendimento[]>
  findById(id: number): Promise<Empreendimento | null>
  create(data: CreateEmpreendimentoDTO): Promise<Empreendimento>
  update(id: number, data: UpdateEmpreendimentoDTO): Promise<Empreendimento | null>
  delete(id: number): Promise<boolean>
}
