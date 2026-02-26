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
  criadoEm: string
  atualizadoEm: string
}

export interface CreateEmpreendimentoDTO {
  nome: string
  empreendedor: string
  municipio: string
  segmento: Segmento
  contato: string
  status: Status
}

export type UpdateEmpreendimentoDTO = Partial<CreateEmpreendimentoDTO>
