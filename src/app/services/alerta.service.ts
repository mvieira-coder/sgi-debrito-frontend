import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Alerta } from '../models/alerta';
import { API_URL } from './api';
@Injectable({ providedIn: 'root' })
export class AlertaService {
  private http = inject(HttpClient);
  listar() {
    return this.http.get<Alerta[]>(API_URL + '/alertas');
  }
}
