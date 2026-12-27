
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'empleados',
    loadComponent: () =>
      import('./features/empleados/pages/empleados-lista')
        .then(m => m.EmpleadosLista)
  },
  {
    path: '',
    redirectTo: 'empleados',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'empleados'
  }
];
