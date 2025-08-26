export interface Imovel {
  id: number;
  titulo: string;
  corretorId: number;
  tipo: string; // "Apartamento", "Casa", etc.
  cidade: string;
  preco: number;
  descricao: string;
  imagemUrl: string;
}
