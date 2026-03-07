import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ToastData {
  mensagem: string;
  tipo: 'sucesso' | 'erro';
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  // Guarda o estado atual do Toast
  private toastAtual = new BehaviorSubject<ToastData | null>(null);
  toast$ = this.toastAtual.asObservable();

  mostrarSucesso(mensagem: string) {
    this.mostrar(mensagem, 'sucesso');
  }

  mostrarErro(mensagem: string) {
    this.mostrar(mensagem, 'erro');
  }

  private mostrar(mensagem: string, tipo: 'sucesso' | 'erro') {
    this.toastAtual.next({ mensagem, tipo });

    // Esconde o toast automaticamente após 3.5 segundos
    setTimeout(() => {
      this.fechar();
    }, 3500);
  }

  fechar() {
    this.toastAtual.next(null);
  }
}
