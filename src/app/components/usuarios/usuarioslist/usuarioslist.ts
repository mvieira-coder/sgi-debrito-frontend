import { Component, inject, OnDestroy, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { MdbModalModule, MdbModalRef, MdbModalService } from 'mdb-angular-ui-kit/modal';
import { MdbRippleModule } from 'mdb-angular-ui-kit/ripple';
import { Usuario } from '../../../models/usuario';
import { UsuarioService } from '../../../services/usuario.service';
import { Usuariosdetails } from '../usuariosdetails/usuariosdetails';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-usuarioslist',
  standalone: true,
  imports: [MdbModalModule, MdbRippleModule, Usuariosdetails],
  templateUrl: './usuarioslist.html',
  styleUrl: './usuarioslist.scss',
})
export class Usuarioslist implements OnInit, OnDestroy {
  lista: Usuario[] = [];
  registroEdit = new Usuario();
  carregando = false;
  operando = false;
  salvando = false;
  erroLista = '';
  private service = inject(UsuarioService);
  private modalService = inject(MdbModalService);
  @ViewChild('modalDetalhe') modalDetalhe!: TemplateRef<unknown>;
  modalRef: MdbModalRef<unknown> | null = null;

  ngOnInit(): void {
    this.findAll();
  }
  ngOnDestroy(): void {
    this.modalRef?.close();
  }

  findAll(): void {
    this.carregando = true;
    this.erroLista = '';
    this.service.findAll().subscribe({
      next: (dados) => {
        this.lista = dados;
        this.carregando = false;
      },
      error: (erro: HttpErrorResponse) => {
        this.carregando = false;
        this.erroLista = 'Não foi possível carregar a lista. Tente novamente.';
        this.mostrarErro(erro);
      },
    });
  }

  novo(): void {
    this.registroEdit = new Usuario();
    this.abrirModal();
  }

  editar(registro: Usuario): void {
    if (registro.id == null || this.operando) return;
    this.operando = true;
    this.service.findById(registro.id).subscribe({
      next: (dados) => {
        this.registroEdit = Object.assign(new Usuario(), dados);
        this.operando = false;
        this.abrirModal();
      },
      error: (erro: HttpErrorResponse) => {
        this.operando = false;
        this.mostrarErro(erro);
      },
    });
  }

  private abrirModal(): void {
    this.salvando = false;
    this.modalRef = this.modalService.open(this.modalDetalhe, {
      modalClass: 'modal-dialog-centered',
      ignoreBackdropClick: true,
      keyboard: false,
    });
  }

  fecharModal(): void {
    if (!this.salvando) this.modalRef?.close();
  }

  retornoDetalhe(_registro: Usuario): void {
    this.salvando = false;
    this.modalRef?.close();
    this.findAll();
  }

  excluir(registro: Usuario): void {
    if (registro.id == null || this.operando) return;
    const id = registro.id;
    this.operando = true;
    Swal.fire({
      title: 'Inativar usuário?',
      text: 'O registro será inativado. Seu histórico será mantido.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sim, inativar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#b42332',
    }).then((resultado) => {
      if (!resultado.isConfirmed) {
        this.operando = false;
        return;
      }
      this.service.delete(id).subscribe({
        next: () => {
          this.operando = false;
          this.findAll();
          void Swal.fire({
            title: 'Inativado!',
            text: 'Registro inativado com sucesso.',
            icon: 'success',
            confirmButtonText: 'OK',
          });
        },
        error: (erro: HttpErrorResponse) => {
          this.operando = false;
          this.mostrarErro(erro);
        },
      });
    });
  }

  private mostrarErro(erro: HttpErrorResponse): void {
    const mensagem =
      erro.error?.mensagem ??
      (erro.status === 0
        ? 'Não foi possível conectar ao servidor. Confira se o backend está rodando na porta 8080.'
        : erro.status === 404
          ? 'Registro não encontrado. Atualize a listagem.'
          : 'Não foi possível concluir a operação. Tente novamente.');
    void Swal.fire({
      title: 'Não foi possível concluir',
      text: mensagem,
      icon: 'error',
      confirmButtonText: 'OK',
    });
  }
}
