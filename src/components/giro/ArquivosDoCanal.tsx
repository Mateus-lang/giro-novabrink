import type { ArquivoCanal } from "@/lib/api/canais-mock";

interface ArquivosDoCanalProps {
  arquivos: ArquivoCanal[];
}

export function ArquivosDoCanal({ arquivos }: ArquivosDoCanalProps) {
  return (
    <ul className="flex flex-col gap-3" aria-label="Relatórios necessários">
      {arquivos.map((arquivo) => (
        <li key={arquivo.campo} className="rounded-lg border p-4">
          <p className="font-medium">{arquivo.rotulo}</p>
          <p className="text-muted-foreground">{arquivo.descricao}</p>
        </li>
      ))}
    </ul>
  );
}
