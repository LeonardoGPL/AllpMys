import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core'; // 🚨 IMPORTAMOS AQUI
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EventoService, Evento } from '../../services/evento';
import { AuthService } from '../../services/auth/auth';

@Component({
  selector: 'app-evento-detalhe',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './evento-detalhe.html',
  styleUrls: ['./evento-detalhe.scss'],
})
export class EventoDetalheComponent implements OnInit {
  private eventoService = inject(EventoService);
  private authService = inject(AuthService);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef); // 🚨 INJETAMOS O DETECTOR DE MUDANÇAS

  evento: Evento | null = null;
  usuarioIdLogado = '';

  estaInscrito: boolean = false;
  vagasEsgotadas: boolean = false;

  carregando: boolean = true;
  erroMsg: string = '';

  ngOnInit(): void {
    const usuario = this.authService.getUsuarioAtual();
    this.usuarioIdLogado = usuario ? String(usuario._id) : '';

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.carregarEvento(id);
    } else {
      this.carregando = false;
      this.erroMsg = 'ID do evento não encontrado.';
      this.cdr.detectChanges(); // 🚨 FORÇA ATUALIZAÇÃO
    }
  }

  carregarEvento(id: string): void {
    this.carregando = true;
    this.erroMsg = '';

    this.eventoService.getEventoById(id).subscribe({
      next: (dados) => {
        if (!dados) {
          this.erroMsg = 'O evento não pôde ser carregado.';
          this.carregando = false;
          this.cdr.detectChanges(); // 🚨 FORÇA ATUALIZAÇÃO
          return;
        }

        this.evento = dados;

        try {
          this.verificarRegras();
        } catch (e) {
          console.error('❌ ERRO AO VERIFICAR REGRAS:', e);
        }

        this.carregando = false;
        this.cdr.detectChanges(); // 🚨 O SEGREDO ESTÁ AQUI: Avisa o HTML que o carregamento acabou!
      },
      error: (err) => {
        this.carregando = false;
        this.erroMsg = err.error?.erro || 'Erro ao carregar os detalhes do evento.';
        this.cdr.detectChanges(); // 🚨 FORÇA ATUALIZAÇÃO
      },
    });
  }

  verificarRegras(): void {
    if (this.evento) {
      const listaInscritos = Array.isArray(this.evento.inscritos) ? this.evento.inscritos : [];
      this.estaInscrito = listaInscritos.includes(this.usuarioIdLogado);
      this.vagasEsgotadas = listaInscritos.length >= (this.evento.vagasTotais || 0);
    }
  }

  inscrever(): void {
    if (this.evento?._id && this.usuarioIdLogado) {
      this.eventoService.inscrever(this.evento._id, this.usuarioIdLogado).subscribe({
        next: () => {
          alert('Inscrição realizada com sucesso!');
          this.carregarEvento(this.evento!._id!);
        },
        error: (err) => alert(err.error?.erro || 'Erro ao inscrever.'),
      });
    }
  }

  cancelarInscricao(): void {
    if (this.evento?._id && this.usuarioIdLogado) {
      if (confirm('Deseja mesmo cancelar sua inscrição?')) {
        this.eventoService.cancelarInscricao(this.evento._id, this.usuarioIdLogado).subscribe({
          next: () => {
            alert('Inscrição cancelada com sucesso.');
            this.carregarEvento(this.evento!._id!);
          },
          error: (err) => alert(err.error?.erro || 'Erro ao cancelar.'),
        });
      }
    }
  }
}
