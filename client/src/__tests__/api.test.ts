import { describe, it, expect, vi, beforeEach } from 'vitest'
import { api } from '@/lib/api'

const API_URL = 'http://localhost:3000/api'

const mockEmpreendimento = {
  id: 1,
  nome: 'Tech Corp SC',
  empreendedor: 'João Silva',
  municipio: 'Florianópolis',
  segmento: 'tecnologia',
  contato: 'joao@techcorp.com.br',
  status: 'ativo',
  criadoEm: '2025-01-01T00:00:00.000Z',
  atualizadoEm: '2025-01-01T00:00:00.000Z',
}

describe('api', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  describe('list', () => {
    it('deve retornar lista de empreendimentos', async () => {
      const mockResponse = [mockEmpreendimento]
      vi.spyOn(globalThis, 'fetch').mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve(mockResponse),
      } as Response)

      const result = await api.list()
      expect(result).toEqual(mockResponse)
      expect(fetch).toHaveBeenCalledWith(`${API_URL}/empreendimentos`)
    })

    it('deve lançar erro quando resposta não ok', async () => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValue({
        ok: false,
        status: 500,
        json: () => Promise.resolve({ error: 'Erro interno' }),
      } as Response)

      await expect(api.list()).rejects.toThrow('Erro interno')
    })
  })

  describe('create', () => {
    it('deve criar empreendimento', async () => {
      const data = {
        nome: 'Tech Corp SC',
        empreendedor: 'João',
        municipio: 'Florianópolis',
        segmento: 'tecnologia' as const,
        contato: 'joao@test.com',
        status: 'ativo' as const,
      }

      vi.spyOn(globalThis, 'fetch').mockResolvedValue({
        ok: true,
        status: 201,
        json: () => Promise.resolve({ ...mockEmpreendimento, ...data }),
      } as Response)

      const result = await api.create(data)
      expect(result.nome).toBe(data.nome)
      expect(fetch).toHaveBeenCalledWith(`${API_URL}/empreendimentos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
    })
  })

  describe('update', () => {
    it('deve atualizar empreendimento', async () => {
      const data = { nome: 'Novo Nome' }

      vi.spyOn(globalThis, 'fetch').mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ ...mockEmpreendimento, ...data }),
      } as Response)

      const result = await api.update(1, data)
      expect(result.nome).toBe('Novo Nome')
      expect(fetch).toHaveBeenCalledWith(`${API_URL}/empreendimentos/1`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
    })
  })

  describe('remove', () => {
    it('deve remover empreendimento', async () => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValue({
        ok: true,
        status: 204,
        json: () => Promise.reject(),
      } as Response)

      await expect(api.remove(1)).resolves.toBeUndefined()
      expect(fetch).toHaveBeenCalledWith(`${API_URL}/empreendimentos/1`, {
        method: 'DELETE',
      })
    })
  })

  describe('handleResponse errors', () => {
    it('deve tratar array de erros de validação', async () => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValue({
        ok: false,
        status: 400,
        json: () =>
          Promise.resolve({
            error: [
              { message: 'Nome é obrigatório' },
              { message: 'Contato é obrigatório' },
            ],
          }),
      } as Response)

      await expect(api.list()).rejects.toThrow(
        'Nome é obrigatório, Contato é obrigatório'
      )
    })

    it('deve tratar resposta sem JSON', async () => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValue({
        ok: false,
        status: 500,
        json: () => Promise.reject(new Error('no json')),
      } as Response)

      await expect(api.list()).rejects.toThrow('Erro na requisição')
    })
  })
})
