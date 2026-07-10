import { Routes } from '@angular/router';

export const STUDENT_ROUTES: Routes = [
  { path: 'dashboard', loadComponent: () => import('./dashboard/student-dashboard.component').then(m => m.StudentDashboardComponent) },
  { path: 'results', loadComponent: () => import('./results/student-results.component').then(m => m.StudentResultsComponent) },
  { path: 'profile', loadComponent: () => import('./profile/student-profile.component').then(m => m.StudentProfileComponent) },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];
