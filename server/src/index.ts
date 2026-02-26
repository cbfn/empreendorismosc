import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { createEmpreendimentoRoutes } from './interface/empreendimento-routes.js'
import { createMunicipioRoutes } from './interface/municipio-routes.js'
import { EmpreendimentoService } from './application/empreendimento-service.js'
import { DrizzleEmpreendimentoRepository } from './infrastructure/empreendimento-repository.js'

const app = express()
const port = process.env.PORT || 3000

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

const repository = new DrizzleEmpreendimentoRepository()
const service = new EmpreendimentoService(repository)

app.use('/api/empreendimentos', createEmpreendimentoRoutes(service))
app.use('/api/municipios', createMunicipioRoutes())

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`)
})

export default app
