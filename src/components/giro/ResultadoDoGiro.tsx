import { CircleCheckIcon, DownloadIcon, TriangleAlertIcon } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import type { Aviso, ResultadoGiro } from "@/lib/api/tipos";

/** Acima desta quantidade, a lista de avisos rola dentro do alerta. */
const MAX_AVISOS_SEM_ROLAGEM = 8;

interface ResultadoDoGiroProps {
  resultado: ResultadoGiro;
  baixado: boolean;
  onBaixar: () => void;
  onReenviar: () => void;
  onRecomecar: () => void;
}

export function ResultadoDoGiro({
  resultado,
  baixado,
  onBaixar,
  onReenviar,
  onRecomecar,
}: ResultadoDoGiroProps) {
  const { avisos, nomeArquivo } = resultado;
  const temAvisos = avisos.length > 0;

  return (
    <div className="flex flex-col gap-4">
      {temAvisos ? (
        <AlertaDeAvisos avisos={avisos} />
      ) : (
        <Alert
          role="status"
          className="border-emerald-300 bg-emerald-50 text-emerald-950"
        >
          <CircleCheckIcon aria-hidden />
          <AlertTitle>Giro gerado com sucesso</AlertTitle>
          <AlertDescription className="break-all text-emerald-900">
            {nomeArquivo}
          </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button size="lg" onClick={onBaixar}>
          <DownloadIcon aria-hidden />
          {temAvisos ? "Baixar mesmo assim" : "Baixar giro"}
        </Button>
        {temAvisos && (
          <Button size="lg" variant="outline" onClick={onReenviar}>
            Reenviar planilha
          </Button>
        )}
        {baixado && (
          <Button size="lg" variant="outline" onClick={onRecomecar}>
            Gerar outro giro
          </Button>
        )}
      </div>
    </div>
  );
}

function AlertaDeAvisos({ avisos }: { avisos: Aviso[] }) {
  const rola = avisos.length > MAX_AVISOS_SEM_ROLAGEM;

  return (
    <Alert className="border-amber-300 bg-amber-50 text-amber-950">
      <TriangleAlertIcon aria-hidden />
      <AlertTitle>
        {avisos.length === 1
          ? "1 aviso encontrado"
          : `${avisos.length} avisos encontrados`}
      </AlertTitle>
      <AlertDescription className="text-amber-900">
        <ul
          aria-label="Lista de avisos"
          // tabIndex: permite rolar a lista pelo teclado.
          tabIndex={rola ? 0 : undefined}
          className={
            rola
              ? "mt-1 flex max-h-64 flex-col gap-2 overflow-y-auto pr-2"
              : "mt-1 flex flex-col gap-2"
          }
        >
          {avisos.map((aviso, indice) => (
            // O mesmo SKU pode ter mais de um aviso, então ele não serve de key.
            <li key={indice}>
              <span className="font-medium">
                {aviso.sku === null ? "Sem SKU" : `SKU ${aviso.sku}`}
              </span>
              {": "}
              {aviso.motivo}
            </li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  );
}
