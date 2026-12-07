import { Routes } from '@angular/router';
import { IniciComponent } from './pages/inici/inici.component';
import { ReceptaLlistaComponent } from './components/recepta-llista/recepta-llista.component';
import { authGuard } from './guards/auth.guard';

const NOM_APP = 'The Recipe Archive';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'inici' },
  {
    path: 'inici',
    component: IniciComponent,
    title: `Inici | ${NOM_APP}`,
    data: { breadcrumb: 'Inici' }
  },
  {
    path: 'receptes',
    data: { breadcrumb: 'Receptes' },
    children: [
      {
        path: '',
        component: ReceptaLlistaComponent,
        title: `Receptes | ${NOM_APP}`
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./pages/recepta-detall/recepta-detall.component').then(
            (m) => m.ReceptaDetallComponent
          ),
        title: `Detall de la recepta | ${NOM_APP}`,
        data: { breadcrumb: 'Detall' }
      }
    ]
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then((m) => m.LoginComponent),
    title: `Accés | ${NOM_APP}`,
    data: { breadcrumb: 'Accés' }
  },
  {
    path: 'gestio',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/gestio/gestio.routes').then((m) => m.GESTIO_ROUTES),
    data: { breadcrumb: 'Gestió' }
  },
  { path: '**', redirectTo: 'inici' }
];
