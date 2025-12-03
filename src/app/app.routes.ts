import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { JustificacionComponent } from './justificacion/justificacion.component';
import { InstalacionComponent } from './instalacion/instalacion.component';
import { PrimerosPasosComponent } from './primeros-pasos/primeros-pasos.component';
import { UtilizacionComponent } from './utilizacion/utilizacion.component';
import { FuncionamientoComponent } from './funcionamiento/funcionamiento.component';
import { ConclusionesComponent } from './conclusiones/conclusiones.component';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: HomeComponent },
  { path: 'justificacion', component: JustificacionComponent },
  { path: 'instalacion', component: InstalacionComponent },
  { path: 'primeros-pasos', component: PrimerosPasosComponent },
  { path: 'utilizacion', component: UtilizacionComponent },
  { path: 'funcionamiento', component: FuncionamientoComponent },
  { path: 'conclusiones', component: ConclusionesComponent },
  { path: '**', redirectTo: 'inicio' }
];