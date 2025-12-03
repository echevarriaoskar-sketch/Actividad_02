import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';

import { HomeComponent } from './home/home.component';
import { JustificacionComponent } from './justificacion/justificacion.component';
import { InstalacionComponent } from './instalacion/instalacion.component';
import { PrimerosPasosComponent } from './primeros-pasos/primeros-pasos.component';
import { UtilizacionComponent } from './utilizacion/utilizacion.component';
import { FuncionamientoComponent } from './funcionamiento/funcionamiento.component';
import { ConclusionesComponent } from './conclusiones/conclusiones.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterModule,
    HomeComponent,
    JustificacionComponent,
    InstalacionComponent,
    PrimerosPasosComponent,
    UtilizacionComponent,
    FuncionamientoComponent,
    ConclusionesComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}