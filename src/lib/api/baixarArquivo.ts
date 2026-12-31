// O navegador lê a URL depois do clique. Liberar na mesma hora pode cancelar
// o download em alguns navegadores, por isso esperamos um pouco.
const ESPERA_PARA_LIBERAR_MS = 10_000;

/** Baixa um arquivo que já está na memória do navegador. */
export function baixarArquivo(arquivo: Blob, nomeArquivo: string): void {
  const url = URL.createObjectURL(arquivo);

  const link = document.createElement("a");
  link.href = url;
  link.download = nomeArquivo;
  document.body.append(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), ESPERA_PARA_LIBERAR_MS);
}
