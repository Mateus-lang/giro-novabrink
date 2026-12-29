// Único ponto de comunicação com o backend: os componentes chamam gerarGiro
// e não sabem se a resposta veio do mock ou da API.

import { gerarGiroMock } from "@/lib/api/giroMock";
import type { ErroGiro, ResultadoGiro } from "@/lib/api/tipos";

const USAR_MOCK = true;

/**
 * Envia os relatórios e devolve a planilha gerada.
 * @param arquivos um arquivo por campo, ex.: { vendas: File, inventario: File }
 * @throws {ErroGiro} quando o giro não pode ser gerado
 */
export async function gerarGiro(
  canal: string,
  arquivos: Record<string, File>,
): Promise<ResultadoGiro> {
  const dados = new FormData();
  dados.append("canal", canal);
  for (const [campo, arquivo] of Object.entries(arquivos)) {
    dados.append(campo, arquivo);
  }

  if (USAR_MOCK) {
    return gerarGiroMock(dados);
  }

  // TODO: chamar a API real quando o formato da resposta for decidido.
  // Falta definir como os avisos e o arquivo vêm juntos na mesma resposta.
  //
  // const resposta = await fetch("/api/giro", { method: "POST", body: dados });
  // if (!resposta.ok) {
  //   throw { status: resposta.status, mensagem: ... } satisfies ErroGiro;
  // }
  // return { avisos: ..., arquivo: ..., nomeArquivo: ... };
  throw {
    status: 501,
    mensagem: "A comunicação com o servidor ainda não foi implementada.",
  } satisfies ErroGiro;
}
