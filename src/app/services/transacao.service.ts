import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Transacao } from '../models/transacao';
import { API_URL } from './api';
export interface NovaTransacao {
  descricao: string;
  valor: number;
  tipo: string;
  data: string | null;
  vencimento: string | null;
  pago: boolean;
  clienteId: number | null;
  funcionarioId: number | null;
}
@Injectable({ providedIn: 'root' })
export class TransacaoService {
  private http = inject(HttpClient);
  private url = API_URL + '/transacoes';
  findAll() {
    return this.http.get<Transacao[]>(this.url);
  }
  consultarSaldo() {
    return this.http.get<number>(this.url + '/saldo');
  }
  save(dados: NovaTransacao) {
    return this.http.post<Transacao>(this.url, dados);
  }
  pagar(id: number) {
    return this.http.put<Transacao>(this.url + '/' + id + '/pagamento', {});
  }
  delete(id: number) {
    return this.http.delete<void>(this.url + '/' + id);
  }
}
