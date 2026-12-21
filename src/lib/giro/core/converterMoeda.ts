// Converter Texto em número

export function converterMoeda(valor: string | undefined) {
  //remover o R$ e o ponto da string, transformar a vírgula em ponto e tirar os espaços vazios
  if (valor == undefined) {
    valor = "0"
  }
  valor = valor.replace(/[^\d,-]/g, "").replace(",", ".");

  return Number(valor.trim());
}
