import { describe, it, expect } from 'vitest'
import { createEmpreendimentoSchema, updateEmpreendimentoSchema } from '../../src/domain/empreendimento.js'

describe('createEmpreendimentoSchema', () => {
  const validData = {
    nome: 'Tech Corp SC',
    empreendedor: 'João Silva',
    municipio: 'Florianópolis',
    segmento: 'tecnologia' as const,
    contato: 'joao@techcorp.com.br',
    status: 'ativo' as const,
  }

  it('deve aceitar dados válidos', () => {
    const result = createEmpreendimentoSchema.parse(validData)
    expect(result).toEqual(validData)
  })

  it('deve definir status padrão como ativo', () => {
    const { status, ...dataWithoutStatus } = validData
    const result = createEmpreendimentoSchema.parse(dataWithoutStatus)
    expect(result.status).toBe('ativo')
  })

  it('deve rejeitar nome vazio', () => {
    expect(() =>
      createEmpreendimentoSchema.parse({ ...validData, nome: '' })
    ).toThrow()
  })

  it('deve rejeitar empreendedor vazio', () => {
    expect(() =>
      createEmpreendimentoSchema.parse({ ...validData, empreendedor: '' })
    ).toThrow()
  })

  it('deve rejeitar município vazio', () => {
    expect(() =>
      createEmpreendimentoSchema.parse({ ...validData, municipio: '' })
    ).toThrow()
  })

  it('deve rejeitar segmento inválido', () => {
    expect(() =>
      createEmpreendimentoSchema.parse({ ...validData, segmento: 'educacao' })
    ).toThrow()
  })

  it('deve aceitar todos os segmentos válidos', () => {
    const segmentos = ['tecnologia', 'comercio', 'industria', 'servicos', 'agronegocio']
    for (const segmento of segmentos) {
      const result = createEmpreendimentoSchema.parse({ ...validData, segmento })
      expect(result.segmento).toBe(segmento)
    }
  })

  it('deve rejeitar status inválido', () => {
    expect(() =>
      createEmpreendimentoSchema.parse({ ...validData, status: 'pendente' })
    ).toThrow()
  })

  it('deve rejeitar contato vazio', () => {
    expect(() =>
      createEmpreendimentoSchema.parse({ ...validData, contato: '' })
    ).toThrow()
  })
})

describe('updateEmpreendimentoSchema', () => {
  it('deve aceitar atualização parcial', () => {
    const result = updateEmpreendimentoSchema.parse({ nome: 'Novo Nome' })
    expect(result).toEqual({ nome: 'Novo Nome' })
  })

  it('deve aceitar objeto vazio', () => {
    const result = updateEmpreendimentoSchema.parse({})
    expect(result).toEqual({})
  })

  it('deve rejeitar segmento inválido na atualização', () => {
    expect(() =>
      updateEmpreendimentoSchema.parse({ segmento: 'invalido' })
    ).toThrow()
  })
})
