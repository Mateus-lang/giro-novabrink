"use client";

import { LoaderCircleIcon } from "lucide-react";
import { useState } from "react";

import { ArquivosDoCanal } from "@/components/giro/ArquivosDoCanal";
import { ResultadoDoGiro } from "@/components/giro/ResultadoDoGiro";
import { SeletorCanal } from "@/components/giro/SeletorCanal";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { baixarArquivo } from "@/lib/api/baixarArquivo";
import type { Canal } from "@/lib/api/canais-mock";
import { gerarGiro } from "@/lib/api/giroClient";
import type { ResultadoGiro } from "@/lib/api/tipos";

interface GerarGiroProps {
  canais: Canal[];
}

/** Em que ponto do fluxo a tela está. Só existe resultado na etapa "pronto". */
type Etapa =
  | { nome: "preenchendo" }
  | { nome: "gerando" }
  | { nome: "pronto"; resultado: ResultadoGiro; baixado: boolean };

const PREENCHENDO: Etapa = { nome: "preenchendo" };

export function GerarGiro({ canais }: GerarGiroProps) {
  const [canalId, setCanalId] = useState<string | null>(null);
  const [anexos, setAnexos] = useState<Record<string, File>>({});
  const [etapa, setEtapa] = useState<Etapa>(PREENCHENDO);

  const canal = canais.find((item) => item.id === canalId);
  const gerando = etapa.nome === "gerando";

  // Trocar o canal ou um anexo descarta o resultado, que deixaria de
  // corresponder ao que está na tela.
  function handleCanalChange(novoCanalId: string | null) {
    setCanalId(novoCanalId);
    setAnexos({});
    setEtapa(PREENCHENDO);
  }

  function handleAnexar(campo: string, arquivo: File) {
    setAnexos((atuais) => ({ ...atuais, [campo]: arquivo }));
    setEtapa(PREENCHENDO);
  }

  async function handleGerar(canal: Canal) {
    setEtapa({ nome: "gerando" });
    try {
      const resultado = await gerarGiro(canal.id, anexos);
      setEtapa({ nome: "pronto", resultado, baixado: false });
    } catch (erro) {
      // TODO: trocar o console.log pela tela de erro.
      console.log("Erro ao gerar o giro:", erro);
      setEtapa(PREENCHENDO);
    }
  }

  function handleBaixar(resultado: ResultadoGiro) {
    baixarArquivo(resultado.arquivo, resultado.nomeArquivo);
    setEtapa({ nome: "pronto", resultado, baixado: true });
  }

  function handleReenviar() {
    setAnexos({});
    setEtapa(PREENCHENDO);
  }

  return (
    <Card className="w-full max-w-xl [--card-spacing:--spacing(6)]">
      <CardHeader>
        <CardTitle className="text-xl">
          <h1>Gerar Giro</h1>
        </CardTitle>
        <CardDescription>
          Escolha o canal, anexe os relatórios e baixe a planilha pronta para o
          BI.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <SeletorCanal
          canais={canais}
          canalId={canalId}
          onCanalChange={handleCanalChange}
          disabled={gerando}
        />
        {/* aria-live: leitores de tela anunciam a troca do conteúdo. */}
        <div aria-live="polite">
          {canal ? (
            <ArquivosDoCanal
              arquivos={canal.arquivos}
              anexos={anexos}
              onAnexar={handleAnexar}
              disabled={gerando}
            />
          ) : (
            <p className="text-muted-foreground">
              Escolha um canal de venda para ver quais relatórios são
              necessários.
            </p>
          )}
        </div>
        {canal && etapa.nome !== "pronto" && (
          <Button
            size="lg"
            disabled={gerando}
            onClick={() => handleGerar(canal)}
          >
            {gerando && (
              <LoaderCircleIcon className="animate-spin" aria-hidden />
            )}
            {gerando ? "Gerando..." : "Gerar giro"}
          </Button>
        )}
        {etapa.nome === "pronto" && (
          <ResultadoDoGiro
            resultado={etapa.resultado}
            baixado={etapa.baixado}
            onBaixar={() => handleBaixar(etapa.resultado)}
            onReenviar={handleReenviar}
            onRecomecar={() => handleCanalChange(null)}
          />
        )}
      </CardContent>
    </Card>
  );
}
