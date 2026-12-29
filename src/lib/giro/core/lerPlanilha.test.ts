import { describe, expect, it } from "vitest";
import { lerPlanilha } from "./lerPlanilha";

describe("Transformar string em uma data válida", () => {
  it.each([
    {
      valor:
        "Intervalo de visualização=[15/12/2026 - 15/12/2026]",
      esperado: [1],
    },
    {
      valor: "",
      esperado: null,
    },
  ])("Deve retornar a data", ({ valor, esperado }) => {
    expect(lerPlanilha(valor)).toEqual(esperado);
  });
});
