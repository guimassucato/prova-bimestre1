export type CriarViagemInput = {
  nome: string
  dataSaida: string
  dataChegada: string
  valor: number
  destinos?: { nome: string }[]
}

export type AtualizarViagemInput = {
  nome?: string
  dataSaida?: string
  dataChegada?: string
  valor?: number
  destinos?: { nome: string }[]
}
