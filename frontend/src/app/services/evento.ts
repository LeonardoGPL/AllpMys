import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Evento {
  _id?: string;
  titulo: string;
  descricao: string;
  dataHora: string | Date;
  local: string;
  categoria: string;
  vagasTotais: number;
  inscritos?: string[];
  imagemUrl?: string; // A URL da thumbnail que você pediu
  organizadorId: string;
  status?: string; // Virtual property do Mongoose
}

@Injectable({
  providedIn: 'root',
})
export class EventoService {
  private apiUrl = 'http://localhost:3000/api/eventos';

  constructor(private http: HttpClient) {}

  // Busca eventos (aceita filtros opcionais)
  getEventos(texto?: string, categoria?: string, ordemData?: string): Observable<Evento[]> {
    let params = new HttpParams();
    if (texto) params = params.set('texto', texto);
    if (categoria) params = params.set('categoria', categoria);
    if (ordemData) params = params.set('ordemData', ordemData);

    return this.http.get<Evento[]>(this.apiUrl, { params });
  }

  getEventoById(id: string): Observable<Evento> {
    return this.http.get<Evento>(`${this.apiUrl}/${id}`);
  }

  criarEvento(evento: Evento): Observable<Evento> {
    return this.http.post<Evento>(this.apiUrl, evento);
  }

  atualizarEvento(id: string, evento: Partial<Evento>): Observable<Evento> {
    return this.http.put<Evento>(`${this.apiUrl}/${id}`, evento);
  }

  excluirEvento(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  inscrever(eventoId: string, usuarioId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/${eventoId}/inscrever`, { usuarioId });
  }

  cancelarInscricao(eventoId: string, usuarioId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/${eventoId}/cancelar-inscricao`, { usuarioId });
  }
}
