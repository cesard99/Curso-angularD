import { Component } from '@angular/core';

@Component({
  selector: 'app-heroe',
  templateUrl: './heroe.component.html',
  standalone: false,
})
export class HeroeComponent {
  nombre: string = 'Iron-Man';
  edad: number = 43;

  obtenerNombre(): string {
    return `${this.nombre} - ${this.edad}`;
  }

  get nombreCapitalizado() {
    return this.nombre.toUpperCase();
  }

  cambiarHeroe(): void {
    this.nombre = 'Spider-Man';
  }

  cambiarEdad(): void {
    this.edad = 21;
  }
}
