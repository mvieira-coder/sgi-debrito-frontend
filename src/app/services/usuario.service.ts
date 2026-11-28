import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario';
import { API_URL } from './api';
@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private http = inject(HttpClient);
  private url = API_URL + '/usuarios';
  findAll(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.url);
  }
  findById(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(this.url + '/' + id);
  }
  save(dados: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.url, this.dados(dados));
  }
  update(id: number, dados: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(this.url + '/' + id, this.dados(dados));
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/' + id);
  }
  private dados(dados: Usuario) {
    return { nome: dados.nome, login: dados.login, senha: dados.senha, papel: dados.papel };
  }
}
