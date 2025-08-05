import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroeComponent } from './heroes/heroe/heroe.component';
import { ListadoComponent } from './heroes/listado/listado.component';
import { HeroeModule } from './heroes/heroe.module';
import { contadorModule } from './contador/contador.module';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [HeroeModule, contadorModule],
})
export class AppComponent {}
