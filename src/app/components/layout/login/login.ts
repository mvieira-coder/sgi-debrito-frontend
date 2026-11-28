import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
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
  styleUrl: './login.scss',
})
export class Login {
  usuario = '';
  senha = '';
  entrando = false;
  private loginService = inject(LoginService);
  private router = inject(Router);
  logar(formulario: NgForm): void {
    if (formulario.invalid || this.entrando) return;
    this.entrando = true;
    this.loginService.logar(this.usuario, this.senha).subscribe({
      next: () => {
        this.entrando = false;
        this.senha = '';
        void this.router.navigate(['/principal/clientes']);
      },
      error: (erro: HttpErrorResponse) => {
        this.entrando = false;
        void Swal.fire(
          'Não foi possível entrar',
          erro.status === 401
            ? 'E-mail ou senha incorretos.'
            : 'Não foi possível conectar ao sistema. Tente novamente.',
          'error',
        );
      },
    });
  }
}
