import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private apiUrl = 'http://localhost:3000/api/auth';

  // Usamos BehaviorSubject para avisar a Navbar quando o login mudar
  private usuarioAtual = new BehaviorSubject<any>(this.obterUsuarioDoStorage());
  usuario$ = this.usuarioAtual.asObservable();

  login(credenciais: any): Observable<any> {
    return this.http
      .post(`${this.apiUrl}/login`, credenciais)
      .pipe(tap((usuario) => this.salvarSessao(usuario)));
  }

  registro(dados: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/registro`, dados);
  }

  logout(): void {
    localStorage.removeItem('usuarioLogado');
    this.usuarioAtual.next(null);
    this.router.navigate(['/login']);
  }

  getUsuarioAtual(): any {
    return this.usuarioAtual.value;
  }

  private salvarSessao(usuario: any): void {
    localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
    this.usuarioAtual.next(usuario);
  }

  private obterUsuarioDoStorage(): any {
    const usuarioStr = localStorage.getItem('usuarioLogado');
    return usuarioStr ? JSON.parse(usuarioStr) : null;
  }
}
