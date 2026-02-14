import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RickService } from './rick'; // Aquí llamamos al mensajero

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  personajes: any[] = []; // Aquí guardaremos la lista
  cargando: boolean = true; // Para mostrar un aviso mientras carga

  constructor(private servicioRick: RickService) {}

  ngOnInit() {
    // Le pedimos al mensajero que traiga los datos
    this.servicioRick.obtenerPersonajes().subscribe((datos) => {
      this.personajes = datos.results; // Guardamos los resultados
      this.cargando = false; // Ya no estamos cargando
    });
  }
}