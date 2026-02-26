import { Router } from 'express'
import type { Request, Response } from 'express'
import { municipiosSC } from '../domain/municipios.js'

export function createMunicipioRoutes(): Router {
  const router = Router()

  router.get('/', (_req: Request, res: Response) => {
    res.json(municipiosSC)
  })

  return router
}
