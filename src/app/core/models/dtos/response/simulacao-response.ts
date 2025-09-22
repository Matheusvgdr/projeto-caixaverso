import { ProdutoResponse } from "./produto-response"

export class SimulacaoResponse {
  produto: ProdutoResponse
  valorSolicitado: string
  prazoMeses: number
  taxaJurosAnual: string
  taxaJurosEfetivaMensal: string
  valorTotalComJuros: string
  valorParcelaMensal: string
  memoriaCalculo: MemoriaCalculoDto[]
}

export class MemoriaCalculoDto {
  mes: number
  amortizacao: string
  juros: string
  saldoDevedor: string
}
