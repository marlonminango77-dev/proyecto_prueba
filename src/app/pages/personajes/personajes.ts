import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PersonajesService } from '../../services/personajes';

@Component({
  selector: 'app-personajes',
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './personajes.html',
  styleUrl: './personajes.css'
})
export class Personajes implements OnInit {

  personajes: any[] = [];

  private personajesService = inject(PersonajesService);

  ngOnInit(): void {

    this.personajesService.obtenerPersonajes()
      .subscribe({
        next: (respuesta) => {
          this.personajes = respuesta.results;
        },
        error: (error) => {
          console.error('Error al consultar personajes', error);
        }
      });

  }
}