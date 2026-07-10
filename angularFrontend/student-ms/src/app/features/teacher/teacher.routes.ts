import { Routes } from '@angular/router';

export const TEACHER_ROUTES: Routes = [
  { path: 'dashboard', loadComponent: () => import('./dashboard/teacher-dashboard.component').then(m => m.TeacherDashboardComponent) },
  { path: 'exams', loadComponent: () => import('./exams/teacher-exams.component').then(m => m.TeacherExamsComponent) },
  { path: 'results', loadComponent: () => import('./results/teacher-results.component').then(m => m.TeacherResultsComponent) },
  { path: 'students', loadComponent: () => import('../admin/students/admin-students.component').then(m => m.AdminStudentsComponent) },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];
