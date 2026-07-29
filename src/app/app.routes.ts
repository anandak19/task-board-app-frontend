import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth/auth-guard';
import { guestGuard } from '@core/guards/guest/guest-guard';
import { BoardResolver } from '@features/kanban-board/resolvers/board-resolver';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'board',
    pathMatch: 'full',
  },

  {
    path: '',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout').then(
        (m) => m.AuthLayout,
      ),
    canActivateChild: [guestGuard],
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import(
            './features/auth/pages/login-page/login-page'
          ).then((m) => m.LoginPage),
      },
    ],
  },

  {
    path: '',
    loadComponent: () =>
      import('./layouts/dashboard-layout/dashboard-layout').then(
        (m) => m.DashboardLayout,
      ),
    canActivateChild: [authGuard],
    children: [
      {
        path: 'board',
        resolve: {
          board: BoardResolver,
        },
        loadComponent: () =>
          import(
            './features/kanban-board/pages/kanban-board-page/kanban-board-page'
          ).then((m) => m.KanbanBoardPage),
      },
      {
        path: 'tasks',
        loadComponent: () =>
          import(
            './features/task-list/pages/tasks-list-page/tasks-list-page'
          ).then((m) => m.TasksListPage),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import(
            '@features/settings/pages/settings-page/settings-page'
          ).then((m) => m.SettingsPage),
      },
    ],
  },

  {
    path: '**',
    redirectTo: 'login',
  },
];