import { inject } from '@angular/core';
import { CanActivateChildFn, Router, Routes } from '@angular/router';
import { LoginService } from './services/login.service';
import { Login } from './components/layout/login/login';
import { Principal } from './components/layout/principal/principal';
import { Funcionarioslist } from './components/funcionarios/funcionarioslist/funcionarioslist';
import { Clienteslist } from './components/clientes/clienteslist/clienteslist';
import { Usuarioslist } from './components/usuarios/usuarioslist/usuarioslist';
import { Transacoeslist } from './components/transacoes/transacoeslist';

// Verificação simples da navegação mockada. Não protege os endpoints do backend.
const acessoSimulado: CanActivateChildFn = rota => {
  const papel = inject(LoginService).papel;
  const router = inject(Router);
  if (!papel) return router.createUrlTree(['/login']);
  if (papel === 'ATENDENTE' && rota.routeConfig?.path !== 'clientes') {
    return router.createUrlTree(['/principal/clientes']);
  }
  return true;
};

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  {
    path: 'principal', component: Principal, canActivateChild: [acessoSimulado],
    children: [
      { path: '', redirectTo: 'clientes', pathMatch: 'full' },
      { path: 'funcionarios', component: Funcionarioslist },
      { path: 'clientes', component: Clienteslist },
      { path: 'usuarios', component: Usuarioslist },
      { path: 'caixa', component: Transacoeslist }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
