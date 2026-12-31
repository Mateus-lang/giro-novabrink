// TEMPORÁRIO: simula o backend enquanto /api/giro não existe.
// Para escolher a resposta, use ?mock= na URL da página:
//   ?mock=sucesso | avisos (padrão) | muitos-avisos | erro422 | erro400 | erro500

import type { Aviso, ErroGiro, ResultadoGiro } from "@/lib/api/tipos";

const ESPERA_MS = 1500;

const AVISOS: Aviso[] = [7210, 7209, 7253, 6550].map((sku) => ({
  sku,
  motivo: "Receita informada, mas sem unidades vendidas. Linha ignorada.",
}));

// Mais de 8 avisos e alguns sem SKU, para conferir a rolagem e o "Sem SKU".
const MUITOS_AVISOS: Aviso[] = Array.from({ length: 12 }, (_, indice) => ({
  sku: indice % 5 === 0 ? null : 7200 + indice,
  motivo: "Receita informada, mas sem unidades vendidas. Linha ignorada.",
}));

function criarResultado(avisos: Aviso[]): ResultadoGiro {
  return {
    avisos,
    // Este Blob NÃO é um Excel de verdade: é só um texto, e não abre no Excel
    // mesmo com o nome terminando em .xlsx. Serve para testar o download.
    arquivo: new Blob(["Arquivo simulado, não é uma planilha."]),
    nomeArquivo: "giro_amazon_2026-12-15.xlsx",
  };
}

export async function gerarGiroMock(dados: FormData): Promise<ResultadoGiro> {
  // Permite conferir no console o que seria enviado ao backend.
  console.log("[mock] campos enviados:", Array.from(dados.keys()));

  await new Promise((resolve) => setTimeout(resolve, ESPERA_MS));

  const cenario = new URLSearchParams(window.location.search).get("mock");

  switch (cenario) {
    case "sucesso":
      return criarResultado([]);
    case "muitos-avisos":
      return criarResultado(MUITOS_AVISOS);
    case "erro422":
      throw {
        status: 422,
        mensagem:
          "O arquivo anexado em 'Relatório de inventário' não parece ser um relatório de inventário da Amazon.",
      } satisfies ErroGiro;
    case "erro400":
      throw {
        status: 400,
        mensagem: "Falta anexar o Relatório de vendas.",
      } satisfies ErroGiro;
    case "erro500":
      throw {
        status: 500,
        mensagem: "Erro inesperado no servidor.",
      } satisfies ErroGiro;
    default:
      // "avisos", sem parâmetro ou com um valor desconhecido.
      return criarResultado(AVISOS);
  }
}
