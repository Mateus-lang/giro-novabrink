import { describe, expect, it } from "vitest";
import { lerPlanilha } from "./lerPlanilha";

describe.skip("Transformar string em uma data válida", () => {
  it("deve extrair as datas de uma string válida", () => {
    const resultado = lerPlanilha("Intervalo de visualização=[15/12/2026 - 15/12/2026]");
    expect(resultado).toEqual(["15/12/2026", "15/12/2026"]);
  });

  it("deve retornar null se a string for vazia ou undefined", () => {
    expect(lerPlanilha("")).toBeNull();
    expect(lerPlanilha(undefined)).toBeNull();
  });
});
