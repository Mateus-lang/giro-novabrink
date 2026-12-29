import { describe, expect, it } from "vitest";
import { extrairDatas } from "./amazon";

describe("Transformar string em uma data válida", () => {
  it("deve extrair as datas de uma string válida", () => {
    const resultado = extrairDatas("Intervalo de visualização=[15/12/2026 - 15/12/2026]");
    expect(resultado).toEqual(["15/12/2026", "15/12/2026"]);
  });

  it("deve retornar um erro se a string for vazia ou undefined", () => {
    expect(() => extrairDatas("")).toThrow();
    expect(() => extrairDatas(undefined)).toThrow();
  });

  it("deve retornar uma data válida", () => {
    
  })
});
