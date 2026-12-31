import { PaperclipIcon } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import type { ArquivoCanal } from "@/lib/api/canais-mock";
import { cn } from "@/lib/utils";

interface ArquivosDoCanalProps {
  arquivos: ArquivoCanal[];
  /** Arquivos já escolhidos, um por campo. */
  anexos: Record<string, File>;
  onAnexar: (campo: string, arquivo: File) => void;
  disabled?: boolean;
}

export function ArquivosDoCanal({
  arquivos,
  anexos,
  onAnexar,
  disabled = false,
}: ArquivosDoCanalProps) {
  return (
    <ul className="flex flex-col gap-3" aria-label="Relatórios necessários">
      {arquivos.map(({ campo, rotulo, descricao }) => {
        const anexo = anexos[campo];

        return (
          <li key={campo} className="rounded-lg border p-4">
            <p className="font-medium">{rotulo}</p>
            <p className="text-muted-foreground">{descricao}</p>
            <div className="mt-3 flex items-center gap-3">
              {/* O input fica escondido porque o texto nativo ("Nenhum arquivo
                  escolhido") não acompanha o estado. O label faz o papel do
                  botão, e o nome do arquivo vem de "anexos". */}
              <input
                id={`arquivo-${campo}`}
                type="file"
                accept=".xlsx,.xls,.csv"
                className="peer sr-only"
                aria-label={`Anexar ${rotulo}`}
                aria-describedby={`nome-${campo}`}
                disabled={disabled}
                onChange={(evento) => {
                  const arquivo = evento.target.files?.[0];
                  if (arquivo) onAnexar(campo, arquivo);
                  // Permite escolher o mesmo arquivo de novo.
                  evento.target.value = "";
                }}
              />
              <label
                htmlFor={`arquivo-${campo}`}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "cursor-pointer peer-focus-visible:border-ring peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50 peer-disabled:pointer-events-none peer-disabled:opacity-50",
                )}
              >
                <PaperclipIcon aria-hidden />
                {anexo ? "Trocar arquivo" : "Escolher arquivo"}
              </label>
              <span
                id={`nome-${campo}`}
                className="min-w-0 flex-1 truncate text-muted-foreground"
                title={anexo?.name}
              >
                {anexo?.name ?? "Nenhum arquivo anexado"}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
