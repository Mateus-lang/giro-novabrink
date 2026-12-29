"use client";

import { useState } from "react";

import { ArquivosDoCanal } from "@/components/giro/ArquivosDoCanal";
import { SeletorCanal } from "@/components/giro/SeletorCanal";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Canal } from "@/lib/api/canais-mock";
import { gerarGiro } from "@/lib/api/giroClient";

interface GerarGiroProps {
  canais: Canal[];
}

export function GerarGiro({ canais }: GerarGiroProps) {
  const [canalId, setCanalId] = useState<string | null>(null);
  const canal = canais.find((item) => item.id === canalId);

  async function handleGerar(canal: Canal) {
    try {
      // TODO: enviar os arquivos anexados quando a tela tiver o upload.
      const resultado = await gerarGiro(canal.id, {});
      // TODO: trocar os console.log pela tela de resultado.
      console.log("Giro gerado:", resultado);
    } catch (erro) {
      console.log("Erro ao gerar o giro:", erro);
    }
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
          onCanalChange={setCanalId}
        />
        {/* aria-live: leitores de tela anunciam a troca do conteúdo. */}
        <div aria-live="polite">
          {canal ? (
            <ArquivosDoCanal arquivos={canal.arquivos} />
          ) : (
            <p className="text-muted-foreground">
              Escolha um canal de venda para ver quais relatórios são
              necessários.
            </p>
          )}
        </div>
        {canal && (
          <Button size="lg" onClick={() => handleGerar(canal)}>
            Gerar giro
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
