import { Routes } from '@angular/router';

import { Login } from './features/auth/login/login';
import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { MainLayout } from './shared/components/main-layout/main-layout';

import { authGuard } from './core/guards/auth.guard';
import { HabitManagement } from './features/habits/habit-management/habit-management';

export const routes: Routes = [

  {
    path: 'login',
    component: Login
  },

  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'habits',
        component: HabitManagement
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
    ]
  },

  {
    path: '**',
    redirectTo: ''
  }
];