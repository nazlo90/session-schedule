import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/scheduler/scheduler.component').then((m) => m.SchedulerComponent),
  },
];
