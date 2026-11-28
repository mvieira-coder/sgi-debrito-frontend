import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Matricula, NovaMatricula } from '../models/matricula';
import { API_URL } from './api';
@Injectable({ providedIn: 'root' })
export class MatriculaService {
  private http = inject(HttpClient);
  listar() {
    return this.http.get<Matricula[]>(API_URL + '/matriculas');
  }
  salvar(dados: NovaMatricula) {
    return this.http.post<Matricula>(API_URL + '/matriculas', dados);
  }
}
