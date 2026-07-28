import { Routes } from '@angular/router';
import { LoginPage } from './features/auth/pages/login-page/login-page';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { DashboardLayout } from './layouts/dashboard-layout/dashboard-layout';
import { KanbanBoardPage } from './features/kanban-board/pages/kanban-board-page/kanban-board-page';
import { TasksListPage } from './features/task-list/pages/tasks-list-page/tasks-list-page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  {
    path: '',
    component: AuthLayout,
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
