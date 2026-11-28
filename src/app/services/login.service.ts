import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoginService {
  private http = inject(HttpClient);
  private API = 'http://localhost:8080/api/login';

  get papel(): string | null {
    const papel = sessionStorage.getItem('sgi-papel');
    return papel === 'ADMIN' || papel === 'ATENDENTE' ? papel : null;
  }

  logar(login: string, senha: string): Observable<string> {
    return this.http
      .post(this.API, { username: login, password: senha }, { responseType: 'text' })
      .pipe(
        tap((token: string) => {
          localStorage.setItem('token', token);
          const papelExtraido = this.extrairPapelDoToken(token);
          sessionStorage.setItem('sgi-papel', papelExtraido);
        })
      );
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  sair(): void {
    localStorage.removeItem('token');
    sessionStorage.removeItem('sgi-papel');
  }

 private extrairPapelDoToken(token: string): string {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const bruto = JSON.stringify(payload).toUpperCase();
      if (bruto.includes('ATENDENTE')) return 'ATENDENTE';
      return 'ADMIN';
    } catch {
      return 'ADMIN';
    }
  }
}
