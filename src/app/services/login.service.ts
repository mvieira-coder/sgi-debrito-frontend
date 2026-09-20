import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoginService {
  // Somente simulação para a atividade. Não consulta o CRUD de usuários.
  get papel(): string | null {
    const papel = sessionStorage.getItem('sgi-papel');
    return papel === 'ADMIN' || papel === 'ATENDENTE' ? papel : null;
  }

  logar(login: string, senha: string): boolean {
    if (login === 'admin' && senha === 'admin123') {
      sessionStorage.setItem('sgi-papel', 'ADMIN');
      return true;
    }
    if (login === 'atendente' && senha === 'atendente123') {
      sessionStorage.setItem('sgi-papel', 'ATENDENTE');
      return true;
    }
    this.sair();
    return false;
  }

  sair(): void { sessionStorage.removeItem('sgi-papel'); }
}
