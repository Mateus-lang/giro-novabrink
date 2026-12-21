// Tipos compartilhados do domínio do giro.
export interface DadosBrutos {
  cnpj: string;
  dataEstoque: Date;
  sku: number;
  ean: number;
  tituloProduto: string;
  qtdEstoque: number;
  valorEstoque: number;
  qtdVendaLoja?: number;
  qtdVendaEcom?: number;
  valorVendaLoja?: number;
  valorVendaEcom?: number;
}

export interface ValorUnitario extends DadosBrutos {
  unEstoque: number;
  unVendaLoja?: number;
  unVendaEcom?: number;
}
