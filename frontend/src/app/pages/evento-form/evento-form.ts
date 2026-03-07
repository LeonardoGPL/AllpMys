import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { EventoService, Evento } from '../../services/evento';
import { AuthService } from '../../services/auth/auth';
import { ToastService } from '../../services/toast/toast';

@Component({
  selector: 'app-evento-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './evento-form.html',
  styleUrl: './evento-form.scss',
})
export class EventoFormComponent implements OnInit {
  private toastService = inject(ToastService);
  private eventoService = inject(EventoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);

  eventoId: string | null = null;
  dataMinima: string = '';

  // Objeto base para o formulário
  evento: Evento = {
    titulo: '',
    descricao: '',
    dataHora: '',
    local: '',
    categoria: '',
    vagasTotais: 0,
    imagemUrl: '', // Campo da thumbnail
    organizadorId: this.authService.getUsuarioAtual()._id, // ID do organizador logado
  };

  ngOnInit(): void {
    const hoje = new Date();
    hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
    this.dataMinima = hoje.toISOString().slice(0, 16);
    // Verifica se estamos na rota de edição capturando o ID da URL
    this.eventoId = this.route.snapshot.paramMap.get('id');
    if (this.eventoId) {
      this.eventoService.getEventoById(this.eventoId).subscribe((dados) => (this.evento = dados));
    }
  }
  salvarEvento(): void {
    // CORREÇÃO: Pega o ID do usuário logado exatamente na hora de salvar
    const usuarioLogado = this.authService.getUsuarioAtual();
    if (usuarioLogado) {
      this.evento.organizadorId = String(usuarioLogado._id);
    }

    if (this.eventoId) {
      this.eventoService.atualizarEvento(this.eventoId, this.evento).subscribe({
        next: () => {
          this.toastService.mostrarSucesso('Evento atualizado com sucesso!');
          this.router.navigate(['/organizador']);
        },
        error: (err) => this.toastService.mostrarErro(err.error?.erro || 'Erro ao atualizar.'),
      });
    } else {
      this.eventoService.criarEvento(this.evento).subscribe({
        next: () => {
          this.toastService.mostrarSucesso('Evento criado com sucesso!');
          this.router.navigate(['/organizador']);
        },
        error: (err) => this.toastService.mostrarErro(err.error?.erro || 'Erro ao criar evento.'),
      });
    }
  }
}
