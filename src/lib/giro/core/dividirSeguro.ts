// Divisão segura: trata divisor zero ou ausente.

export function dividirSeguro(
  dividendo: number | undefined,
  divisor: number | undefined,
):number {
  if (dividendo === undefined || divisor === undefined || divisor === 0) {
    return 0
  }

  const divisao = dividendo / divisor;
  return divisao;
}
