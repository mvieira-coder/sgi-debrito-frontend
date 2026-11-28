import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, finalize, tap } from 'rxjs';
import { Usuario } from '../models/usuario';
import { API_URL } from './api';
interface Sessao {
  token: string;
  usuario: Usuario;
}
@Injectable({ providedIn: 'root' })
export class LoginService {
  private http = inject(HttpClient);
  private router = inject(Router);
  usuario: Usuario | null = null;
  get papel(): string | null {
    return this.usuario?.papel ?? null;
  }
  logar(login: string, senha: string): Observable<Sessao> {
    return this.http
      .post<Sessao>(API_URL + '/api/login', { username: login.trim(), password: senha })
      .pipe(
        tap((sessao) => {
          sessionStorage.setItem('sgi-token', sessao.token);
          this.usuario = sessao.usuario;
        }),
      );
  }
  conferirSessao(): Observable<Usuario> {
    return this.http
      .get<Usuario>(API_URL + '/api/sessao')
      .pipe(tap((usuario) => (this.usuario = usuario)));
  }
  limparSessao(): void {
    sessionStorage.removeItem('sgi-token');
    this.usuario = null;
  }
  sair(): void {
    this.http
      .post<void>(API_URL + '/api/logout', {})
      .pipe(
        finalize(() => {
          this.limparSessao();
          void this.router.navigate(['/login']);
        }),
      )
      .subscribe({ error: () => {} });
  }
}
