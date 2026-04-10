import type { FastifyReply, FastifyRequest } from 'fastify';
import { viagemService } from '../services/viagem.service'
import type { AtualizarViagemInput, CriarViagemInput } from '../types/viagem.types';

type IdParam = { id: string }
type DestinoParams = { id: string; destinoId: string }
type CriarDestinoBody = { nome: string }

export const viagemController = {
  async listar() {
    return viagemService.listar()
  },

  async buscarPorId(request: FastifyRequest<{ Params: IdParam }>, reply: FastifyReply) {
    const viagem = await viagemService.buscarPorId(Number(request.params.id))

    if (!viagem) {
      return reply.status(404).send({ error: 'Nao encontrado' })
    }

    return viagem
  },

  async criar(request: FastifyRequest<{ Body: CriarViagemInput }>, reply: FastifyReply) {
    const viagem = await viagemService.criar(request.body)
    return reply.status(201).send(viagem)
  },

  async atualizar(
    request: FastifyRequest<{ Params: IdParam; Body: AtualizarViagemInput }>,
    reply: FastifyReply
  ) {
    try {
      const viagem = await viagemService.atualizar(Number(request.params.id), request.body)
      return viagem
    } catch {
      return reply.status(404).send({ error: 'Nao encontrado' })
    }
  },

  async remover(request: FastifyRequest<{ Params: IdParam }>, reply: FastifyReply) {
    try {
      await viagemService.remover(Number(request.params.id))
      return reply.status(204).send()
    } catch {
      return reply.status(404).send({ error: 'Nao encontrado' })
    }
  },

  async adicionarDestino(
    request: FastifyRequest<{ Params: IdParam; Body: CriarDestinoBody }>,
    reply: FastifyReply
  ) {
    const destino = await viagemService.adicionarDestino(
      Number(request.params.id),
      request.body.nome
    )
    return reply.status(201).send(destino)
  },

  async removerDestino(request: FastifyRequest<{ Params: DestinoParams }>, reply: FastifyReply) {
    try {
      await viagemService.removerDestino(Number(request.params.destinoId))
      return reply.status(204).send()
    } catch {
      return reply.status(404).send({ error: 'Nao encontrado' })
    }
  },
}