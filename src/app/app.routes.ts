import { Routes } from '@angular/router';
import { Events } from './events/events';
import { EventDetail } from './event-detail/event-detail';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: Events },
  { path: 'events/:id', component: EventDetail },
  { path: 'about', loadComponent: () => import('./about/about').then((module) => module.About) },
  { path: '**', component: NotFound },
];
