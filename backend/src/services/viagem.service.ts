import prismaClient from '../prisma/index'
import type { AtualizarViagemInput, CriarViagemInput } from '../types/viagem.types'

export const viagemService = {
  listar() {
    return prismaClient.viagem.findMany({
      include: { Destino: true },
      orderBy: { nome: 'desc' },
    })
  },

  buscarPorId(id: number) {
    return prismaClient.viagem.findUnique({
      where: { id },
      include: { Destino: true },
    })
  },

  criar(input: CriarViagemInput) {
    const { nome, dataSaida, dataChegada, valor, destinos } = input

    const data: any = {
      nome,
      dataSaida: new Date(dataSaida),
      dataChegada: new Date(dataChegada),
      valor,
    }

    if (destinos) {
      data.Destino = { create: destinos }
    }

    return prismaClient.viagem.create({
      data,
      include: { Destino: true },
    })
  },

  atualizar(id: number, input: AtualizarViagemInput) {
    const { nome, dataSaida, dataChegada, valor, destinos } = input

    const data: Record<string, any> = {}
    if (nome !== undefined) data.nome = nome
    if (dataSaida !== undefined) data.dataSaida = new Date(dataSaida)
    if (dataChegada !== undefined) data.dataChegada = new Date(dataChegada)
    if (valor !== undefined) data.valor = valor
    if (destinos !== undefined) {
      data.Destino = {
        deleteMany: {},
        create: destinos,
      }
    }

    return prismaClient.viagem.update({
      where: { id },
      data,
      include: { Destino: true },
    })
  },

  remover(id: number) {
    return prismaClient.viagem.delete({ where: { id } })
  },

  adicionarDestino(viagemId: number, nome: string) {
    return prismaClient.destino.create({
      data: {
        nome,
        viagemId,
      },
    })
  },

  removerDestino(destinoId: number) {
    return prismaClient.destino.delete({ where: { id: destinoId } })
  },
}