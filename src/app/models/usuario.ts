export type Papel = 'ADMIN' | 'ATENDENTE';
export class Usuario {
  id?: number;
  nome = '';
  login = '';
  senha = '';
  papel: Papel = 'ATENDENTE';
  ativo = true;
}
