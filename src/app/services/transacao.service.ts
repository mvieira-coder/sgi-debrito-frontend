import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transacao } from '../models/transacao';
import { API_URL } from './api';

@Injectable({ providedIn: 'root' })
export class TransacaoService {
  private http = inject(HttpClient);
  private url = API_URL + '/transacoes';

  findAll(): Observable<Transacao[]> {
    return this.http.get<Transacao[]>(this.url);
  }

  consultarSaldo(): Observable<number> {
    return this.http.get<number>(this.url + '/saldo');
  }

  save(dados: Transacao): Observable<Transacao> {
    return this.http.post<Transacao>(this.url, dados);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/' + id);
  }
}
