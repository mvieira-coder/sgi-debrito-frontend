import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente } from '../models/cliente';
import { API_URL } from './api';
@Injectable({ providedIn: 'root' })
export class ClienteService {
  private http = inject(HttpClient);
  private url = API_URL + '/clientes';
  findAll(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.url);
  }
  findById(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(this.url + '/' + id);
  }
  save(dados: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.url, this.dados(dados));
  }
  update(id: number, dados: Cliente): Observable<Cliente> {
    return this.http.put<Cliente>(this.url + '/' + id, this.dados(dados));
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/' + id);
  }
  private dados(dados: Cliente) {
    return {
      nome: dados.nome,
      cpf: dados.cpf,
      telefone: dados.telefone,
      email: dados.email,
      nascimento: dados.nascimento,
      categoria: dados.categoria,
    };
  }
}
