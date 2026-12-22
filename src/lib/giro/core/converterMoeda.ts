// Converter Texto em número

export function converterMoeda(valor: string | undefined) {
  
  if (valor == undefined) {
    valor = "0"
  }
  valor = valor.replace(/[^\d,-]/g, "").replace(",", ".");

  return Number(valor.trim());
}
