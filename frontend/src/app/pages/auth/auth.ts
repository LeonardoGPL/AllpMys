import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrls: ['./auth.scss'],
})
export class AuthComponent {
  authService = inject(AuthService);
  router = inject(Router);

  isLoginMode = true; // Controla se mostra o form de login ou cadastro

  // Objeto para os dados do formulário
  usuario = { nome: '', email: '', senha: '', perfil: 'Participante' };

  alternarModo() {
    this.isLoginMode = !this.isLoginMode;
  }

  onSubmit() {
    if (this.isLoginMode) {
      // Faz Login
      this.authService.login({ email: this.usuario.email, senha: this.usuario.senha }).subscribe({
        next: (res) => {
          // Redireciona dependendo do perfil do usuário
          if (res.perfil === 'Organizador') this.router.navigate(['/organizador']);
          else this.router.navigate(['/participante']);
        },
        error: (err) => alert(err.error.erro),
      });
    } else {
      // Faz Cadastro
      this.authService.registro(this.usuario).subscribe({
        next: () => {
          alert('Cadastro realizado com sucesso! Faça o login.');
          this.isLoginMode = true; // Volta pra tela de login
        },
        error: (err) => alert(err.error.erro),
      });
    }
  }
}
