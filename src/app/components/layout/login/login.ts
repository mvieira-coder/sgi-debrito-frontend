import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';
import { MdbRippleModule } from 'mdb-angular-ui-kit/ripple';
import { LoginService } from '../../../services/login.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, MdbFormsModule, MdbRippleModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  usuario = '';
  senha = '';
  private loginService = inject(LoginService);
  private router = inject(Router);

  logar(formulario: NgForm): void {
    if (formulario.invalid) return;

    this.loginService.logar(this.usuario, this.senha).subscribe({
      next: () => {
        void this.router.navigate(['/principal/clientes']);
      },
      error: () => {
        void Swal.fire({
          title: 'Login inválido',
          text: 'Usuário ou senha incorretos.',
          icon: 'error',
          confirmButtonText: 'Tentar novamente'
        });
      }
    });
  }
}
