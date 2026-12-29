import { GerarGiro } from "@/components/giro/GerarGiro";
import { canaisMock } from "@/lib/api/canais-mock";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-muted p-4">
      <GerarGiro canais={canaisMock} />
    </main>
  );
}
