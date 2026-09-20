import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MdbCollapseModule } from 'mdb-angular-ui-kit/collapse';
import { LoginService } from '../../../services/login.service';
@Component({
  selector: 'app-menu', standalone: true,
  imports: [RouterLink, RouterLinkActive, MdbCollapseModule],
  templateUrl: './menu.html', styleUrl: './menu.scss'
})
export class Menu {
  loginService = inject(LoginService);
  private router = inject(Router);
  sair(): void {
    this.loginService.sair();
    void this.router.navigate(['/login']);
  }
}
