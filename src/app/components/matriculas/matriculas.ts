import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Cliente } from '../../models/cliente';
import { Matricula, NovaMatricula } from '../../models/matricula';
import { ClienteService } from '../../services/cliente.service';
import { MatriculaService } from '../../services/matricula.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-matriculas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './matriculas.html',
})
export class Matriculas implements OnInit {
  lista: Matricula[] = [];
  alunos: Cliente[] = [];
  nova = new NovaMatricula();
  carregando = false;
  salvando = false;
  erro = '';
  private service = inject(MatriculaService);
  private clientes = inject(ClienteService);
  ngOnInit(): void {
    this.carregar();
  }
  carregar(): void {
    this.carregando = true;
    this.erro = '';
    forkJoin({ lista: this.service.listar(), alunos: this.clientes.findAll() }).subscribe({
      next: (d) => {
        this.lista = d.lista;
        this.alunos = d.alunos.filter((a) => a.ativo);
        this.carregando = false;
      },
      error: (e) => {
        this.carregando = false;
        this.erro = e.error?.mensagem ?? 'Não foi possível carregar as matrículas.';
      },
    });
  }
  selecionarAluno(): void {
    this.nova.categoria = this.alunos.find((a) => a.id === this.nova.clienteId)?.categoria ?? 'B';
  }
  salvar(formulario: NgForm): void {
    if (this.salvando || formulario.invalid || !this.nova.pacote.trim()) return;
    this.salvando = true;
    this.service.salvar(this.nova).subscribe({
      next: (m) => {
        this.salvando = false;
        this.nova = new NovaMatricula();
        formulario.resetForm(this.nova);
        this.carregar();
        void Swal.fire({
          title: 'Matrícula registrada',
          text: 'Aulas creditadas e receita de ' + m.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) + ' registrada no caixa.',
          icon: 'success',
        });
      },
      error: (e) => {
        this.salvando = false;
        void Swal.fire({
          title: 'Matrícula não registrada',
          text: e.error?.mensagem ?? 'Confira a conexão e tente novamente.',
          icon: 'error',
        });
      },
    });
  }
}
