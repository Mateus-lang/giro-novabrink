// PROVISÓRIO: estes tipos são um palpite para montar a tela.
// Devem ser revistos quando o formato da resposta de /api/giro for decidido.

export interface Aviso {
  /** null quando o aviso não se refere a um SKU específico. */
  sku: number | null;
  motivo: string;
}

export interface ResultadoGiro {
  avisos: Aviso[];
  arquivo: Blob;
  nomeArquivo: string;
}

export interface ErroGiro {
  status: number;
  mensagem: string;
}
