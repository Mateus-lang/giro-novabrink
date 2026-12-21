import { expect, it, describe } from "vitest";
import { converterMoeda } from "./converterMoeda";

describe("Converte string em número", () => {
  it.each([
    { valor: "R$ 12.978,35", esperado: 12978.35 },
    { valor: "R$ 0,00", esperado: 0.0 },
    { valor: "R$ 134,98", esperado: 134.98 },
    { valor: "", esperado: 0.0 },
    { valor: "-50,00", esperado: -50.0 },
    { valor: undefined, esperado: 0.0 },
  ])(
    'deve retornar "$esperado" quando o valor for "$valor"',
    ({ valor, esperado }) => {
      expect(converterMoeda(valor)).toBe(esperado);
    },
  );
});
