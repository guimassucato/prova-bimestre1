import type { FastifyInstance } from 'fastify'
import { viagemController } from './controller/viagem.controller'

export async function viagemRoutes(app: FastifyInstance) {
  app.get('/viagem', viagemController.listar)
  app.get('/viagem/:id', viagemController.buscarPorId)
  app.post('/viagem', viagemController.criar)
  app.put('/viagem/:id', viagemController.atualizar)
  app.delete('/viagem/:id', viagemController.remover)
  app.post('/viagem/:id/destinos', viagemController.adicionarDestino)
  app.delete('/viagem/:id/destinos/:destinoId', viagemController.removerDestino)
}