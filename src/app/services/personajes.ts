import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PersonajesService {
  
  private http = inject(HttpClient);
  private apiUrl = 'https://rickandmortyapi.com/api/character';

  obtenerPersonajes(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
  
}