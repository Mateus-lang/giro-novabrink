import { describe, it, expect } from "vitest";
import { dividirSeguro } from "./dividirSeguro";

describe("garantir que a divisão por 0 não seja um erro", () => {
  it.each([
    { dividendo: 500, divisor: 0, esperado: 0 },
    { dividendo:0, divisor: 0, esperado: 0 },
    { dividendo:undefined, divisor: 227, esperado: 0 },
    { dividendo: 25542.17, divisor: 227, esperado: 112.52 },
  ])(
    "A divisão de $dividendo por $divisor deverá retornar $esperado",
    ({ dividendo, divisor, esperado }) => {
      expect(dividirSeguro(dividendo,divisor )).toBeCloseTo(esperado, 2);
    },
  );
});
