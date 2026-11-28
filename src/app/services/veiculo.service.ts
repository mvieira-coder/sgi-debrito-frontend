import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Veiculo } from '../models/veiculo';
import { API_URL } from './api';
@Injectable({ providedIn: 'root' })
export class VeiculoService {
  private http = inject(HttpClient);
  private url = API_URL + '/veiculos';
  findAll(): Observable<Veiculo[]> {
    return this.http.get<Veiculo[]>(this.url);
  }
  findById(id: number): Observable<Veiculo> {
    return this.http.get<Veiculo>(this.url + '/' + id);
  }
  save(dados: Veiculo): Observable<Veiculo> {
    return this.http.post<Veiculo>(this.url, this.dados(dados));
  }
  update(id: number, dados: Veiculo): Observable<Veiculo> {
    return this.http.put<Veiculo>(this.url + '/' + id, this.dados(dados));
  }
  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/' + id);
  }
  private dados(dados: Veiculo) {
    return {
      placa: dados.placa,
      modelo: dados.modelo,
      ano: dados.ano,
      categoria: dados.categoria,
      disponivel: dados.disponivel,
    };
  }
}
