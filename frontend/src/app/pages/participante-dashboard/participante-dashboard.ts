// frontend/src/app/pages/participante-dashboard/participante-dashboard.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EventoService, Evento } from '../../services/evento';
import { AuthService } from '../../services/auth/auth';

@Component({
  selector: 'app-participante-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], // Importando FormsModule para os filtros
  templateUrl: './participante-dashboard.html',
  styleUrls: ['./participante-dashboard.scss'],
})
export class ParticipanteDashboardComponent implements OnInit {
  private eventoService = inject(EventoService);
  private authService = inject(AuthService);

  eventos: Evento[] = [];
  eventosExibidos: Evento[] = [];

  usuarioIdLogado = '';
  abaAtiva: 'explorar' | 'inscricoes' = 'explorar';
  // Variáveis para os filtros
  filtroTexto: string = '';
  filtroCategoria: string = '';
  ordemData: string = 'asc'; // asc = crescente, desc = decrescente

  ngOnInit(): void {
    // Limpa os filtros por precaução e busca os eventos automaticamente
    const usuario = this.authService.getUsuarioAtual();
    this.usuarioIdLogado = usuario ? String(usuario._id) : '';
    this.buscarEventos();
  }

  buscarEventos(): void {
    this.eventoService
      .getEventos(this.filtroTexto, this.filtroCategoria, this.ordemData)
      .subscribe({
        next: (dados) => {
          this.eventos = dados;
          this.aplicarFiltroAbas(); // Aplica a regra assim que os dados chegam
        },
        error: (err) => console.error('Erro ao buscar eventos:', err),
      });
  }
  mudarAba(aba: 'explorar' | 'inscricoes'): void {
    this.abaAtiva = aba;
    this.aplicarFiltroAbas();
  }

  aplicarFiltroAbas(): void {
    if (this.abaAtiva === 'inscricoes') {
      this.eventosExibidos = this.eventos.filter((e) =>
        e.inscritos?.includes(this.usuarioIdLogado),
      );
    } else {
      // O truque mágico do Angular: recria a lista para forçar a tela a atualizar!
      this.eventosExibidos = [...this.eventos];
    }
  }
  limparFiltros(): void {
    this.filtroTexto = '';
    this.filtroCategoria = '';
    this.ordemData = 'asc';
    this.buscarEventos();
  }
}
