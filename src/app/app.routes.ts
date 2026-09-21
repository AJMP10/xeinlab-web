import { Routes } from '@angular/router';
import { Shell } from './layout/shell/shell';

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      {
        path: '',
        loadComponent: () => import('./features/home/home').then((m) => m.Home),
        title: 'XeinLab',
      },
      {
        path: 'apps',
        loadComponent: () => import('./features/apps/apps-page').then((m) => m.AppsPage),
        title: 'Aplicaciones — XeinLab',
      },
      {
        path: 'apps/:slug',
        loadComponent: () => import('./features/product/product-page').then((m) => m.ProductPage),
        title: 'App — XeinLab',
      },
      {
        path: 'about',
        loadComponent: () => import('./features/about/about-page').then((m) => m.AboutPage),
        title: 'El laboratorio — XeinLab',
      },
      {
        path: 'feedback',
        loadComponent: () =>
          import('./features/feedback/feedback-page').then((m) => m.FeedbackPage),
        title: 'Reportar error — XeinLab',
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
