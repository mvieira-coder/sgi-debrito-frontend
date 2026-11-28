import { Cliente } from './cliente';
export interface Matricula {
  id: number;
  cliente: Cliente;
  categoria: string;
  pacote: string;
  cargaHoraria: number;
  valor: number;
  data: string;
}
export class NovaMatricula {
  clienteId: number | null = null;
  categoria = 'B';
  pacote = '';
  cargaHoraria: number | null = null;
  valor: number | null = null;
}
