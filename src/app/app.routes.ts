import { Routes } from '@angular/router';
import { Home } from './features/pages/home/home';
import { NotFoundPage } from './features/pages/not-found-page/not-found-page';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Home',
  },
  {
    path: 'team',
    loadComponent: () =>
      import('./features/pages/team/team').then((m) => m.Team),
  },
    {
    path: 'offers',
    loadComponent: () =>
      import('./features/pages/offers/offers').then((m) => m.Offers),
  },
    {
    path: 'contact',
    loadComponent: () =>
      import('./features/pages/contact/contact').then((m) => m.Contact),
  },
    {
    path: 'clients',
    loadComponent: () =>
      import('./features/pages/clients/clients').then((m) => m.Clients),
  },
  {
    path: '**',
    component: NotFoundPage,
    title: 'Page not found',
  },
];
