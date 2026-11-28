import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';
import { MdbRippleModule } from 'mdb-angular-ui-kit/ripple';
import { Funcionario } from '../../../models/funcionario';
import { FuncionarioService } from '../../../services/funcionario.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-funcionariosdetails',
  standalone: true,
  imports: [FormsModule, MdbFormsModule, MdbRippleModule],
  templateUrl: './funcionariosdetails.html',
  styleUrl: './funcionariosdetails.scss',
})
export class Funcionariosdetails {
  @Input() registro = new Funcionario();
  @Output() retorno = new EventEmitter<Funcionario>();
  @Output() cancelar = new EventEmitter<void>();
  @Output() salvandoChange = new EventEmitter<boolean>();
  salvando = false;
  private service = inject(FuncionarioService);

  salvar(formulario: NgForm): void {
    if (this.salvando) return;
    if (formulario.invalid) {
      formulario.control.markAllAsTouched();
      return;
    }
    this.salvando = true;
    this.salvandoChange.emit(true);
    const editando = this.registro.id != null;
    const requisicao =
      this.registro.id != null
        ? this.service.update(this.registro.id, this.registro)
        : this.service.save(this.registro);
    requisicao.subscribe({
      next: (salvo) => {
        this.salvando = false;
        this.salvandoChange.emit(false);
        this.retorno.emit(salvo);
        void Swal.fire({
          title: editando ? 'Alterações salvas!' : 'Cadastro realizado!',
          text: 'Os dados foram salvos com sucesso.',
          icon: 'success',
          confirmButtonText: 'OK',
        });
      },
      error: (erro: HttpErrorResponse) => {
        this.salvando = false;
        this.salvandoChange.emit(false);
        const mensagem =
          erro.error?.mensagem ??
          (erro.status === 0
            ? 'Servidor indisponível. Seus dados continuam no formulário; tente novamente.'
            : erro.status === 404
              ? 'Este registro não existe mais. Cancele e atualize a listagem.'
              : 'Não foi possível salvar. Confira os dados e tente novamente.');
        void Swal.fire({
          title: 'Erro ao salvar',
          text: mensagem,
          icon: 'error',
          confirmButtonText: 'OK',
        });
      },
    });
  }
}
