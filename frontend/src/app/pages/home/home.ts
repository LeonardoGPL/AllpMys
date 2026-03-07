import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core'; // Adicione ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
})
export class HomeComponent implements OnInit {
  private cdr = inject(ChangeDetectorRef); // Injeta o detector de mudanças

  // Verifique se os nomes das 3 imagens são realmente DIFERENTES
  imagensCarrossel: string[] = [
    '/images/evento1.jpg',
    '/images/evento2.jpg',
    '/images/evento3.jpg',
  ];

  indexAtual = 0;

  ngOnInit(): void {
    setInterval(() => {
      this.indexAtual = (this.indexAtual + 1) % this.imagensCarrossel.length;
      this.cdr.detectChanges(); // Força o Angular a atualizar a imagem na tela
    }, 4000);
  }
}
