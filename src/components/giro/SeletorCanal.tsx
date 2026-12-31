import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Canal } from "@/lib/api/canais-mock";

interface SeletorCanalProps {
  canais: Canal[];
  canalId: string | null;
  onCanalChange: (canalId: string | null) => void;
  disabled?: boolean;
}

export function SeletorCanal({
  canais,
  canalId,
  onCanalChange,
  disabled = false,
}: SeletorCanalProps) {
  // Com "items", o campo fechado mostra o nome do canal em vez do id.
  const items = canais.map((canal) => ({ value: canal.id, label: canal.nome }));

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="canal" className="text-sm font-medium">
        Canal de venda
      </label>
      <Select
        items={items}
        value={canalId}
        onValueChange={onCanalChange}
        disabled={disabled}
      >
        <SelectTrigger id="canal" className="w-full">
          <SelectValue placeholder="Selecione um canal" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {canais.map((canal) => (
              <SelectItem
                key={canal.id}
                value={canal.id}
                disabled={!canal.disponivel}
              >
                {canal.nome}
                {!canal.disponivel && (
                  <span className="text-muted-foreground">em breve</span>
                )}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
