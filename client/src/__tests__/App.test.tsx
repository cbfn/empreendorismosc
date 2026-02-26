import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { App } from '@/App'

vi.mock('@/lib/api', () => ({
  api: {
    list: vi.fn().mockResolvedValue([]),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve renderizar o título', async () => {
    render(<App />)
    expect(screen.getByText('Empreendedorismo SC')).toBeInTheDocument()
  })

  it('deve renderizar o botão de novo empreendimento', async () => {
    render(<App />)
    expect(screen.getByText('Novo Empreendimento')).toBeInTheDocument()
  })

  it('deve mostrar mensagem quando não há empreendimentos', async () => {
    render(<App />)
    const msg = await screen.findByText('Nenhum empreendimento cadastrado')
    expect(msg).toBeInTheDocument()
  })
})
