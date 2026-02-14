import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RickService {
  // Esta es la dirección de la API de Rick y Morty
  private url = 'https://rickandmortyapi.com/api/character';

  constructor(private http: HttpClient) { }

  // Esta función hace el trabajo de traer los personajes
  obtenerPersonajes(): Observable<any> {
    return this.http.get(this.url);
  }
}