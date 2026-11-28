import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { LoginService } from './services/login.service';
import { Login } from './components/layout/login/login';
import { Principal } from './components/layout/principal/principal';
import { Funcionarioslist } from './components/funcionarios/funcionarioslist/funcionarioslist';
import { Clienteslist } from './components/clientes/clienteslist/clienteslist';
import { Usuarioslist } from './components/usuarios/usuarioslist/usuarioslist';
import { Veiculoslist } from './components/veiculos/veiculoslist/veiculoslist';
import { Transacoeslist } from './components/transacoes/transacoeslist';
import { Matriculas } from './components/matriculas/matriculas';
import { Alertas } from './components/alertas/alertas';
const acesso: CanActivateFn = (rota) => {
  const login = inject(LoginService);
  const router = inject(Router);
  if (!sessionStorage.getItem('sgi-token')) return router.createUrlTree(['/login']);
  return login.conferirSessao().pipe(
    map((usuario) => {
      const permitido = usuario.papel === 'ADMIN' || usuario.papel === 'ATENDENTE';
      if (!permitido) {
        login.limparSessao();
        return router.createUrlTree(['/login']);
      }
      return rota.data?.['admin'] && usuario.papel !== 'ADMIN'
        ? router.createUrlTree(['/principal/clientes'])
        : true;
    }),
    catchError(() => of(router.createUrlTree(['/login']))),
  );
};
export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  {
    path: 'principal',
    component: Principal,
    canActivate: [acesso],
    canActivateChild: [acesso],
    children: [
      { path: '', redirectTo: 'clientes', pathMatch: 'full' },
      { path: 'clientes', component: Clienteslist },
      { path: 'funcionarios', component: Funcionarioslist },
      { path: 'veiculos', component: Veiculoslist },
      { path: 'usuarios', component: Usuarioslist, data: { admin: true } },
      { path: 'caixa', component: Transacoeslist },
      { path: 'matriculas', component: Matriculas },
      { path: 'alertas', component: Alertas },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
