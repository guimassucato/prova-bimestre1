import prismaClient from "../prisma";
import type { CreateInputInterface } from "../types/viagem.types";

export class ViagemService {
    async create(input: CreateInputInterface) {
        console.log("Criando Viagem");

        const viagem = await prismaClient.viagem.create ({
            data:{
                nome: input.nome,
                dataSaida: input.dataSaida,
                dataChegada: input.dataChegada,
                valor: input.valor

            }
        });

        return {
            id: viagem.id,
            nome: viagem.nome,
            dataSaida: viagem.dataSaida,
            dataChegada: viagem.dataChegada,
            valor: viagem.valor
        }
    }
    
}