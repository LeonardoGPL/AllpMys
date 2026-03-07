import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router'; // Adicione esta linha
import { CommonModule } from '@angular/common'; // Necessário para usar *ngIf depois
import { AuthService } from '../../services/auth/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule], // Importe aqui!
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
})
export class NavbarComponent {
  authService = inject(AuthService);

  sair() {
    this.authService.logout();
  }
}
