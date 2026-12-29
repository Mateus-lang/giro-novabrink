// Adapter da Amazon: traduz os dados da Amazon para o formato interno do giro.


export function extrairDatas(data: string | undefined) {
    const findDateRegex =
  /\[(\d{2}\/\d{2}\/\d{4})\s*-\s*(\d{2}\/\d{2}\/\d{4})\]/;


  if (!data) {
    throw new Error("Data não pode ser vazia ou indefinida");
  }

  const matches = data.match(findDateRegex)

  if (!matches || matches.length < 2) {
    return null;
  }

  const [, dataInicial , dataFinal] = matches;

  const dataInicialValida = new Date(dataInicial.split("/").reverse().join("-"));
  const dataFinalValida = new Date(dataFinal.split("/").reverse().join("-"));

  if (isNaN(dataInicialValida.getTime()) || isNaN(dataFinalValida.getTime())) {
    throw new Error("Datas inválidas");
  }


  return [dataInicialValida, dataFinalValida]
}
