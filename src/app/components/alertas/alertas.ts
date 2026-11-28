import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Alerta } from '../../models/alerta';
import { AlertaService } from '../../services/alerta.service';
@Component({
  selector: 'app-alertas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alertas.html',
})
export class Alertas implements OnInit {
  lista: Alerta[] = [];
  carregando = false;
  erro = '';
  private service = inject(AlertaService);
  ngOnInit(): void {
    this.carregar();
  }
  carregar(): void {
    this.carregando = true;
    this.erro = '';
    this.service.listar().subscribe({
      next: (d) => {
        this.lista = d;
        this.carregando = false;
      },
      error: (e) => {
        this.carregando = false;
        this.erro = e.error?.mensagem ?? 'Não foi possível carregar os alertas.';
      },
    });
  }
}
