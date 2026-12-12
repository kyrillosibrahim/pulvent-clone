import { Routes } from '@angular/router';

import { DEFAULT_LANG } from './core/i18n/language.service';
import { languageResolver } from './core/i18n/language.resolver';

export const routes: Routes = [
  { path: '', redirectTo: `/${DEFAULT_LANG}`, pathMatch: 'full' },
  {
    path: ':lang',
    resolve: { lang: languageResolver },
    runGuardsAndResolvers: 'paramsChange',
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home').then((m) => m.Home),
      },
      {
        path: 'services',
        loadComponent: () => import('./pages/services/services').then((m) => m.Services),
      },
      {
        path: 'services/care',
        loadComponent: () => import('./pages/care/care').then((m) => m.Care),
      },
      {
        path: 'services/:slug',
        loadComponent: () =>
          import('./pages/service-detail/service-detail').then((m) => m.ServiceDetail),
      },
      {
        path: 'projects',
        loadComponent: () => import('./pages/projects/projects').then((m) => m.Projects),
      },
      {
        path: 'projects/:slug',
        loadComponent: () =>
          import('./pages/project-detail/project-detail').then((m) => m.ProjectDetail),
      },
      {
        path: 'about',
        loadComponent: () => import('./pages/about/about').then((m) => m.About),
      },
      {
        path: 'contact',
        loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
      },
    ],
  },
  { path: '**', redirectTo: `/${DEFAULT_LANG}` },
];
