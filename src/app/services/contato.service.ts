import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Contato {
  id: number;
  nome: string;
  telefone: string;
}

export interface ContatoRequest {
  nome: string;
  telefone: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContatoService {

  private readonly apiUrl = 'http://localhost:8080/api/contatos';

  constructor(private http: HttpClient) { }

  findAll(): Observable<Contato[]> {
    return this.http.get<Contato[]>(this.apiUrl);
  }

  findById(id: number): Observable<Contato> {
    return this.http.get<Contato>(`${this.apiUrl}/${id}`);
  }

  create(contato: ContatoRequest): Observable<Contato> {
    return this.http.post<Contato>(this.apiUrl, contato);
  }

  update(id: number, contato: ContatoRequest): Observable<Contato> {
    return this.http.put<Contato>(`${this.apiUrl}/${id}`, contato);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}