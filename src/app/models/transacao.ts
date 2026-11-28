import { Cliente } from './cliente';
import { Funcionario } from './funcionario';
export class Transacao {
  id?: number;
  descricao = '';
  valor: number | null = null;
  tipo = 'ENTRADA';
  data = '';
  vencimento = '';
  pago = true;
  cliente?: Cliente | null;
  funcionario?: Funcionario | null;
  matricula?: { id: number } | null;
}
