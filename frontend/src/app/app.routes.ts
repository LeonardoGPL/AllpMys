// frontend/src/app/app.routes.ts
import { Routes } from '@angular/router';
import { OrganizadorDashboardComponent } from './pages/organizador-dashboard/organizador-dashboard';
import { ParticipanteDashboardComponent } from './pages/participante-dashboard/participante-dashboard';
import { EventoFormComponent } from './pages/evento-form/evento-form';
import { EventoDetalheComponent } from './pages/evento-detalhe/evento-detalhe';
import { AuthComponent } from './pages/auth/auth';
import { HomeComponent } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'participante', component: ParticipanteDashboardComponent },
  { path: 'participante/evento/:id', component: EventoDetalheComponent },
  { path: 'organizador', component: OrganizadorDashboardComponent },
  { path: 'organizador/novo-evento', component: EventoFormComponent },
  { path: 'organizador/editar-evento/:id', component: EventoFormComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: AuthComponent },
];
