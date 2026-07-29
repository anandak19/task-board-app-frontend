import { Routes } from '@angular/router';
import { LoginPage } from './features/auth/pages/login-page/login-page';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { DashboardLayout } from './layouts/dashboard-layout/dashboard-layout';
import { KanbanBoardPage } from './features/kanban-board/pages/kanban-board-page/kanban-board-page';
import { TasksListPage } from './features/task-list/pages/tasks-list-page/tasks-list-page';
import { authGuard } from '@core/guards/auth/auth-guard';
import { guestGuard } from '@core/guards/guest/guest-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'board',
    pathMatch: 'full',
  },

  {
    path: '',
    component: AuthLayout,
    canActivateChild: [guestGuard],
    children: [
      {
        path: 'login',
        
        component: LoginPage,
      },
    ],
  },

  {
    path: '',
    component: DashboardLayout,
    canActivateChild: [authGuard],
    children: [
      {
        path: 'board',
        component: KanbanBoardPage,
      },
      {
        path: 'tasks',
        component: TasksListPage,
      },
    ],
  },

  {
    path: '**',
    redirectTo: 'login',
  },
];
