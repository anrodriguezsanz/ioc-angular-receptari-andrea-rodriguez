import { Routes } from '@angular/router';
import { NovaReceptaPaginaComponent } from './nova-recepta-pagina/nova-recepta-pagina.component';

export const GESTIO_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'nova' },
  {
    path: 'nova',
    component: NovaReceptaPaginaComponent,
    title: 'Nova recepta | The Recipe Archive',
    data: { breadcrumb: 'Nova recepta' }
  }
];
