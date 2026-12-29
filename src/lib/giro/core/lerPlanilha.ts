import { findDateRegex } from "@/lib/utils";

export function lerPlanilha(data: string) {
  const regex = findDateRegex;

  if (!data) {
    return null;
  }

  const dataInicial = data.match(regex);
  console.log(dataInicial);

  return dataInicial
}
