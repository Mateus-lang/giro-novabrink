// TEMPORÁRIO: lista de canais só para montar a tela.
// Será trocada pela config real em src/lib/giro/config/canais.ts.

export interface ArquivoCanal {
  campo: string;
  rotulo: string;
  descricao: string;
}

export interface Canal {
  id: string;
  nome: string;
  disponivel: boolean;
  arquivos: ArquivoCanal[];
}

export const canaisMock: Canal[] = [
  {
    id: "amazon",
    nome: "Amazon",
    disponivel: true,
    arquivos: [
      {
        campo: "vendas",
        rotulo: "Relatório de vendas",
        descricao: "Export do Vendor Central com as vendas do período",
      },
      {
        campo: "inventario",
        rotulo: "Relatório de inventário",
        descricao:
          "Export do Vendor Central do dia seguinte ao fim do período",
      },
    ],
  },
  {
    id: "mercado-livre",
    nome: "Mercado Livre",
    disponivel: false,
    arquivos: [],
  },
  {
    id: "magalu",
    nome: "Magalu",
    disponivel: false,
    arquivos: [],
  },
  {
    id: "lojista",
    nome: "Lojista (planilha modelo)",
    disponivel: false,
    arquivos: [],
  },
];
