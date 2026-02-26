import type {
  Empreendimento,
  CreateEmpreendimentoDTO,
  UpdateEmpreendimentoDTO,
} from '@/types/empreendimento'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    const message =
      typeof body.error === 'string'
        ? body.error
        : Array.isArray(body.error)
          ? body.error.map((e: { message: string }) => e.message).join(', ')
          : 'Erro na requisição'
    throw new Error(message)
  }
  if (response.status === 204) return undefined as T
  return response.json()
}

export const api = {
  async list(): Promise<Empreendimento[]> {
    const response = await fetch(`${API_URL}/empreendimentos`)
    return handleResponse<Empreendimento[]>(response)
  },

  async getById(id: number): Promise<Empreendimento> {
    const response = await fetch(`${API_URL}/empreendimentos/${id}`)
    return handleResponse<Empreendimento>(response)
  },

  async create(data: CreateEmpreendimentoDTO): Promise<Empreendimento> {
    const response = await fetch(`${API_URL}/empreendimentos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return handleResponse<Empreendimento>(response)
  },

  async update(id: number, data: UpdateEmpreendimentoDTO): Promise<Empreendimento> {
    const response = await fetch(`${API_URL}/empreendimentos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return handleResponse<Empreendimento>(response)
  },

  async listMunicipios(): Promise<string[]> {
    const response = await fetch(`${API_URL}/municipios`)
    return handleResponse<string[]>(response)
  },

  async remove(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/empreendimentos/${id}`, {
      method: 'DELETE',
    })
    return handleResponse<void>(response)
  },
}
