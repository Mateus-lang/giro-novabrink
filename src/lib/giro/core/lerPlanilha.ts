import { findDateRegex } from "@/lib/utils";

export function lerPlanilha(data: string | undefined) {

  if (!data) {
    return null;
  }

  const matches = data.match(findDateRegex)

  if (!matches || matches.length < 2) {
    return null;
  }

  const [,dataInicial , dataFinal] = matches;
 

  return [dataInicial, dataFinal]
}
