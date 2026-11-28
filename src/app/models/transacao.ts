import { Cliente } from './cliente';
import { Funcionario } from './funcionario';

export class Transacao {
  id?: number;
  descricao = '';
  valor: number | null = null;
  tipo = 'ENTRADA';
  data = '';
  cliente?: Cliente | null = null;
  funcionario?: Funcionario | null = null;
}
