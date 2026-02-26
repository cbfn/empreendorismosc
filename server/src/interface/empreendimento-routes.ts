import { Router } from 'express'
import type { Request, Response } from 'express'
import { ZodError } from 'zod'
import type { EmpreendimentoService } from '../application/empreendimento-service.js'

export function createEmpreendimentoRoutes(service: EmpreendimentoService): Router {
  const router = Router()

  router.get('/', async (_req: Request, res: Response) => {
    try {
      const empreendimentos = await service.list()
      res.json(empreendimentos)
    } catch {
      res.status(500).json({ error: 'Erro interno do servidor' })
    }
  })

  router.get('/:id', async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id)
      if (isNaN(id)) {
        res.status(400).json({ error: 'ID inválido' })
        return
      }
      const empreendimento = await service.getById(id)
      res.json(empreendimento)
    } catch (error) {
      res.status(404).json({ error: (error as Error).message })
    }
  })

  router.post('/', async (req: Request, res: Response) => {
    try {
      const empreendimento = await service.create(req.body)
      res.status(201).json(empreendimento)
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ error: error.errors })
        return
      }
      res.status(500).json({ error: (error as Error).message })
    }
  })

  router.put('/:id', async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id)
      if (isNaN(id)) {
        res.status(400).json({ error: 'ID inválido' })
        return
      }
      const empreendimento = await service.update(id, req.body)
      res.json(empreendimento)
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ error: error.errors })
        return
      }
      res.status(404).json({ error: (error as Error).message })
    }
  })

  router.delete('/:id', async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id)
      if (isNaN(id)) {
        res.status(400).json({ error: 'ID inválido' })
        return
      }
      await service.delete(id)
      res.status(204).send()
    } catch (error) {
      res.status(404).json({ error: (error as Error).message })
    }
  })

  return router
}
