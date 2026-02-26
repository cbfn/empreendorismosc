import { z } from 'zod'

export const SEGMENTOS = [
  'tecnologia',
  'comercio',
  'industria',
  'servicos',
  'agronegocio',
] as const

export type Segmento = (typeof SEGMENTOS)[number]

export const SEGMENTO_LABELS: Record<Segmento, string> = {
  tecnologia: 'Tecnologia',
  comercio: 'Comércio',
  industria: 'Indústria',
  servicos: 'Serviços',
  agronegocio: 'Agronegócio',
}

export const STATUS_OPTIONS = ['ativo', 'inativo'] as const
export type Status = (typeof STATUS_OPTIONS)[number]

export interface Empreendimento {
  id: number
  nome: string
  empreendedor: string
  municipio: string
  segmento: Segmento
  contato: string
  status: Status
  criadoEm: Date
  atualizadoEm: Date
}

export const createEmpreendimentoSchema = z.object({
  nome: z.string().min(1, 'Nome do empreendimento é obrigatório').max(255),
  empreendedor: z.string().min(1, 'Nome do empreendedor é obrigatório').max(255),
  municipio: z.string().min(1, 'Município é obrigatório').max(255),
  segmento: z.enum(SEGMENTOS, { message: 'Segmento de atuação inválido' }),
  contato: z.string().min(1, 'Contato é obrigatório').max(255),
  status: z.enum(STATUS_OPTIONS).default('ativo'),
})

export const updateEmpreendimentoSchema = createEmpreendimentoSchema.partial()

export type CreateEmpreendimentoDTO = z.infer<typeof createEmpreendimentoSchema>
export type UpdateEmpreendimentoDTO = z.infer<typeof updateEmpreendimentoSchema>
