import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { MdbRippleModule } from 'mdb-angular-ui-kit/ripple';
import { Transacao } from '../../models/transacao';
import { Cliente } from '../../models/cliente';
import { Funcionario } from '../../models/funcionario';
import { TransacaoService } from '../../services/transacao.service';
import { ClienteService } from '../../services/cliente.service';
import { FuncionarioService } from '../../services/funcionario.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-transacoeslist',
  standalone: true,
  imports: [CommonModule, FormsModule, MdbRippleModule],
  templateUrl: './transacoeslist.html'
})
export class Transacoeslist implements OnInit {
  lista: Transacao[] = [];
  clientes: Cliente[] = [];
  funcionarios: Funcionario[] = [];
  saldo = 0;
  novaTransacao = new Transacao();
  clienteIdSelecionado: number | null = null;
  funcionarioIdSelecionado: number | null = null;
  carregando = false;
  operando = false;

  private service = inject(TransacaoService);
  private clienteService = inject(ClienteService);
  private funcionarioService = inject(FuncionarioService);

  ngOnInit(): void {
    this.carregarDados();
    this.carregarVinculos();
  }

  carregarVinculos(): void {
    this.clienteService.findAll().subscribe({
      next: dados => (this.clientes = dados),
      error: () => (this.clientes = [])
    });

    this.funcionarioService.findAll().subscribe({
      next: dados => (this.funcionarios = dados),
      error: () => (this.funcionarios = [])
    });
  }

  carregarDados(): void {
    this.carregando = true;
    this.service.findAll().subscribe({
      next: dados => {
        this.lista = dados;
        this.carregando = false;
      },
      error: (erro: HttpErrorResponse) => {
        this.carregando = false;
        this.mostrarErro(erro);
      }
    });

    this.service.consultarSaldo().subscribe({
      next: valor => (this.saldo = valor ?? 0),
      error: () => (this.saldo = 0)
    });
  }

  salvar(): void {
    if (!this.novaTransacao.descricao.trim() || !this.novaTransacao.valor || this.novaTransacao.valor <= 0) {
      void Swal.fire('Atenção', 'Informe uma descrição e um valor maior que zero.', 'warning');
      return;
    }

    this.novaTransacao.cliente = this.clienteIdSelecionado ? ({ id: this.clienteIdSelecionado } as Cliente) : null;
    this.novaTransacao.funcionario = this.funcionarioIdSelecionado ? ({ id: this.funcionarioIdSelecionado } as Funcionario) : null;

    this.operando = true;
    this.service.save(this.novaTransacao).subscribe({
      next: () => {
        this.operando = false;
        this.novaTransacao = new Transacao();
        this.clienteIdSelecionado = null;
        this.funcionarioIdSelecionado = null;
        this.carregarDados();
        void Swal.fire('Sucesso!', 'Movimentação registrada no caixa.', 'success');
      },
      error: (erro: HttpErrorResponse) => {
        this.operando = false;
        this.mostrarErro(erro);
      }
    });
  }

  excluir(registro: Transacao): void {
    if (registro.id == null || this.operando) return;
    const id = registro.id;
    this.operando = true;

    Swal.fire({
      title: 'Excluir movimentação?',
      text: 'O saldo do caixa será recalculado automaticamente.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sim, excluir',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#b42332'
    }).then(resultado => {
      if (!resultado.isConfirmed) {
        this.operando = false;
        return;
      }
      this.service.delete(id).subscribe({
        next: () => {
          this.operando = false;
          this.carregarDados();
          void Swal.fire('Excluído!', 'Movimentação removida com sucesso.', 'success');
        },
        error: (erro: HttpErrorResponse) => {
          this.operando = false;
          this.mostrarErro(erro);
        }
      });
    });
  }

  private mostrarErro(erro: HttpErrorResponse): void {
    const mensagem = erro.status === 0
      ? 'Não foi possível conectar ao servidor. Confira se o backend está rodando na porta 8080.'
      : 'Não foi possível concluir a operação. Tente novamente.';
    void Swal.fire('Erro', mensagem, 'error');
  }
}
