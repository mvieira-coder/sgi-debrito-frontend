import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { API_URL } from './api';
import { LoginService } from './login.service';
export const meuHttpInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const login = inject(LoginService);
  const daApi = req.url.startsWith(API_URL + '/');
  const token = sessionStorage.getItem('sgi-token');
  if (daApi && token && req.url !== API_URL + '/api/login')
    req = req.clone({ setHeaders: { Authorization: 'Bearer ' + token } });
  return next(req).pipe(
    catchError((erro: HttpErrorResponse) => {
      if (daApi && erro.status === 401 && req.url !== API_URL + '/api/login') {
        login.limparSessao();
        void router.navigate(['/login']);
      }
      return throwError(() => erro);
    }),
  );
};
