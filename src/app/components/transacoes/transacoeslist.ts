import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { forkJoin } from 'rxjs';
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
  imports: [CommonModule, FormsModule],
  templateUrl: './transacoeslist.html',
})
export class Transacoeslist implements OnInit {
  lista: Transacao[] = [];
  clientes: Cliente[] = [];
  funcionarios: Funcionario[] = [];
  saldo: number | null = null;
  novaTransacao = new Transacao();
  clienteIdSelecionado: number | null = null;
  funcionarioIdSelecionado: number | null = null;
  carregando = false;
  operando = false;
  erro = '';
  private service = inject(TransacaoService);
  private clienteService = inject(ClienteService);
  private funcionarioService = inject(FuncionarioService);
  ngOnInit(): void {
    this.carregarDados();
  }
  carregarDados(): void {
    this.carregando = true;
    this.erro = '';
    this.saldo = null;
    forkJoin({
      lista: this.service.findAll(),
      saldo: this.service.consultarSaldo(),
      clientes: this.clienteService.findAll(),
      funcionarios: this.funcionarioService.findAll(),
    }).subscribe({
      next: (dados) => {
        this.lista = dados.lista;
        this.saldo = dados.saldo;
        this.clientes = dados.clientes.filter((c) => c.ativo);
        this.funcionarios = dados.funcionarios.filter((f) => f.ativo);
        this.carregando = false;
      },
      error: (e: HttpErrorResponse) => {
        this.carregando = false;
        this.erro = e.error?.mensagem ?? 'Não foi possível carregar o caixa. Tente novamente.';
      },
    });
  }
  salvar(formulario: NgForm): void {
    if (
      this.operando ||
      formulario.invalid ||
      !this.novaTransacao.descricao.trim() ||
      !this.novaTransacao.valor ||
      this.novaTransacao.valor <= 0
    )
      return;
    this.operando = true;
    const t = this.novaTransacao;
    this.service
      .save({
        descricao: t.descricao,
        valor: t.valor!,
        tipo: t.tipo,
        data: t.data || null,
        vencimento: t.vencimento || null,
        pago: t.pago,
        clienteId: this.clienteIdSelecionado,
        funcionarioId: this.funcionarioIdSelecionado,
      })
      .subscribe({
        next: () => {
          this.operando = false;
          this.novaTransacao = new Transacao();
          this.clienteIdSelecionado = null;
          this.funcionarioIdSelecionado = null;
          formulario.resetForm(this.novaTransacao);
          this.carregarDados();
          void Swal.fire('Salvo', 'Movimentação registrada.', 'success');
        },
        error: (e: HttpErrorResponse) => {
          this.operando = false;
          this.mostrarErro(e);
        },
      });
  }
  pagar(registro: Transacao): void {
    if (!registro.id || this.operando) return;
    this.operando = true;
    this.service.pagar(registro.id).subscribe({
      next: () => {
        this.operando = false;
        this.carregarDados();
      },
      error: (e) => {
        this.operando = false;
        this.mostrarErro(e);
      },
    });
  }
  excluir(registro: Transacao): void {
    if (!registro.id || this.operando || registro.matricula) return;
    const id = registro.id;
    this.operando = true;
    void Swal.fire({
      title: 'Excluir movimentação?',
      text: 'O saldo será recalculado.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sim, excluir',
      cancelButtonText: 'Cancelar',
    }).then((resultado) => {
      if (!resultado.isConfirmed) {
        this.operando = false;
        return;
      }
      this.service.delete(id).subscribe({
        next: () => {
          this.operando = false;
          this.carregarDados();
        },
        error: (e) => {
          this.operando = false;
          this.mostrarErro(e);
        },
      });
    });
  }
  private mostrarErro(e: HttpErrorResponse): void {
    void Swal.fire({
      title: 'Não foi possível concluir',
      text: e.error?.mensagem ?? 'Confira a conexão e tente novamente.',
      icon: 'error',
    });
  }
}
