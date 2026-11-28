export class Veiculo {
  id?: number;
  placa = '';
  modelo = '';
  ano = new Date().getFullYear();
  categoria = 'B';
  disponivel = true;
  ativo = true;
}
