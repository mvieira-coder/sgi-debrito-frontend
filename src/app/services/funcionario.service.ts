import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Funcionario } from '../models/funcionario';
import { API_URL } from './api';
@Injectable({ providedIn: 'root' })
export class FuncionarioService {
  private http = inject(HttpClient);
  private url = API_URL + '/funcionarios';
  findAll(): Observable<Funcionario[]> {
    return this.http.get<Funcionario[]>(this.url);
  }
  findById(id: number): Observable<Funcionario> {
    return this.http.get<Funcionario>(this.url + '/' + id);
  }
  save(dados: Funcionario): Observable<Funcionario> {
    return this.http.post<Funcionario>(this.url, this.dados(dados));
  }
  update(id: number, dados: Funcionario): Observable<Funcionario> {
    return this.http.put<Funcionario>(this.url + '/' + id, this.dados(dados));
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/' + id);
  }
  private dados(dados: Funcionario) {
    return {
      nome: dados.nome,
      cpf: dados.cpf,
      telefone: dados.telefone,
      email: dados.email,
      cargo: dados.cargo,
      categoriaCnh: dados.categoriaCnh,
      numeroCnh: dados.numeroCnh,
      validadeCnh: dados.validadeCnh,
    };
  }
}
