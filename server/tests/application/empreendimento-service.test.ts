import { describe, it, expect, vi, beforeEach } from 'vitest'
import { EmpreendimentoService } from '../../src/application/empreendimento-service.js'
import type { EmpreendimentoRepository } from '../../src/domain/repository.js'
import type { Empreendimento } from '../../src/domain/empreendimento.js'

const mockEmpreendimento: Empreendimento = {
  id: 1,
  nome: 'Tech Corp SC',
  empreendedor: 'João Silva',
  municipio: 'Florianópolis',
  segmento: 'tecnologia',
  contato: 'joao@techcorp.com.br',
  status: 'ativo',
  criadoEm: new Date('2025-01-01'),
  atualizadoEm: new Date('2025-01-01'),
}

function createMockRepository(): EmpreendimentoRepository {
  return {
    findAll: vi.fn().mockResolvedValue([mockEmpreendimento]),
    findById: vi.fn().mockResolvedValue(mockEmpreendimento),
    create: vi.fn().mockResolvedValue(mockEmpreendimento),
    update: vi.fn().mockResolvedValue(mockEmpreendimento),
    delete: vi.fn().mockResolvedValue(true),
  }
}

describe('EmpreendimentoService', () => {
  let service: EmpreendimentoService
  let repository: ReturnType<typeof createMockRepository>

  beforeEach(() => {
    repository = createMockRepository()
    service = new EmpreendimentoService(repository)
  })

  describe('list', () => {
    it('deve retornar todos os empreendimentos', async () => {
      const result = await service.list()
      expect(result).toEqual([mockEmpreendimento])
      expect(repository.findAll).toHaveBeenCalledOnce()
    })
  })

  describe('getById', () => {
    it('deve retornar o empreendimento pelo id', async () => {
      const result = await service.getById(1)
      expect(result).toEqual(mockEmpreendimento)
      expect(repository.findById).toHaveBeenCalledWith(1)
    })

    it('deve lançar erro quando não encontrado', async () => {
      repository.findById = vi.fn().mockResolvedValue(null)
      await expect(service.getById(999)).rejects.toThrow('Empreendimento não encontrado')
    })
  })

  describe('create', () => {
    it('deve criar com dados válidos', async () => {
      const data = {
        nome: 'Tech Corp SC',
        empreendedor: 'João Silva',
        municipio: 'Florianópolis',
        segmento: 'tecnologia' as const,
        contato: 'joao@techcorp.com.br',
        status: 'ativo' as const,
      }

      await service.create(data)
      expect(repository.create).toHaveBeenCalledWith({
        ...data,
        status: 'ativo',
      })
    })

    it('deve rejeitar dados inválidos', async () => {
      const data = { nome: '' } as any
      await expect(service.create(data)).rejects.toThrow()
      expect(repository.create).not.toHaveBeenCalled()
    })
  })

  describe('update', () => {
    it('deve atualizar com dados válidos', async () => {
      const data = { nome: 'Novo Nome' }
      const result = await service.update(1, data)
      expect(result).toEqual(mockEmpreendimento)
      expect(repository.update).toHaveBeenCalledWith(1, data)
    })

    it('deve lançar erro quando não encontrado', async () => {
      repository.update = vi.fn().mockResolvedValue(null)
      await expect(service.update(999, { nome: 'Teste' })).rejects.toThrow(
        'Empreendimento não encontrado'
      )
    })

    it('deve rejeitar segmento inválido', async () => {
      await expect(
        service.update(1, { segmento: 'invalido' } as any)
      ).rejects.toThrow()
    })
  })

  describe('delete', () => {
    it('deve deletar empreendimento existente', async () => {
      await service.delete(1)
      expect(repository.delete).toHaveBeenCalledWith(1)
    })

    it('deve lançar erro quando não encontrado', async () => {
      repository.delete = vi.fn().mockResolvedValue(false)
      await expect(service.delete(999)).rejects.toThrow('Empreendimento não encontrado')
    })
  })
})
