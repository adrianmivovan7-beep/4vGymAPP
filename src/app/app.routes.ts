import { Routes } from '@angular/router';
import { ActivitiesPage } from './pages/activities-page/activities-page';
import { MonitorsPage } from './pages/monitors-page/monitors-page';

export const routes: Routes = [
  { path: '', redirectTo: 'activities', pathMatch: 'full' },
  { path: 'activities', component: ActivitiesPage, title: '4V GYM · Actividades' },
  { path: 'monitors', component: MonitorsPage, title: '4V GYM · Monitores' },
  { path: '**', redirectTo: 'activities' },
];
