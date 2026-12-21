import { describe, it, expect } from "vitest";
import { dividirSeguro } from "./dividirSeguro";

describe("garantir que a divisão por 0 não seja um erro", () => {
  it.each([
    { valor: [500, 0], esperado: 0 },
    { valor: [0, 0], esperado: 0 },
    { valor: [25542.17, 227], esperado: 112.52 },
  ])(
    "A divisão deverá retornar 0 se for infinity ou NaN",
    ({ valor, esperado }) => {
      expect(dividirSeguro(valor)).toBe(esperado);
    },
  );
});
