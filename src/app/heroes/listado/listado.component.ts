import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-listado',
  standalone: false,
  templateUrl: './listado.component.html',
})
export class ListadoComponent {
  heroe: string[] = ['Spider-Man', 'Iron-Man', 'Hulk', 'Thor', 'Ragnar'];
  heroeBorrado: string = '';

  borrarHeore(): void {
    this.heroeBorrado = this.heroe.shift() || '';
  }
}
