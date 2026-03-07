// frontend/src/app/pages/organizador-dashboard/organizador-dashboard.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EventoService, Evento } from '../../services/evento';
import { AuthService } from '../../services/auth/auth';

@Component({
  selector: 'app-organizador-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './organizador-dashboard.html',
  styleUrls: ['./organizador-dashboard.scss'],
})
export class OrganizadorDashboardComponent implements OnInit {
  private eventoService = inject(EventoService);
  private authService = inject(AuthService);
  meusEventos: Evento[] = [];

  ngOnInit(): void {
    this.carregarEventos();
  }

  carregarEventos(): void {
    this.eventoService.getEventos().subscribe((dados) => {
      const usuarioLogado = this.authService.getUsuarioAtual();
      if (usuarioLogado) {
        // Garante que ambos os IDs sejam lidos como texto para a comparação funcionar
        const meuId = String(usuarioLogado._id);
        this.meusEventos = dados.filter((e) => String(e.organizadorId) === meuId);
      }
    });
  }

  excluir(id: string | undefined): void {
    if (id && confirm('Tem certeza que deseja excluir este evento?')) {
      this.eventoService.excluirEvento(id).subscribe(() => {
        this.carregarEventos(); // Recarrega a lista
      });
    }
  }
}
