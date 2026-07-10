import { Routes } from '@angular/router';
import { roleGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },
  { path: 'auth', loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES) },
  { path: 'admin', canActivate: [roleGuard(['Admin'])], loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES) },
  { path: 'teacher', canActivate: [roleGuard(['Teacher'])], loadChildren: () => import('./features/teacher/teacher.routes').then(m => m.TEACHER_ROUTES) },
  { path: 'student', canActivate: [roleGuard(['Student'])], loadChildren: () => import('./features/student/student.routes').then(m => m.STUDENT_ROUTES) },
  { path: 'unauthorized', loadComponent: () => import('./features/auth/unauthorized.component').then(m => m.UnauthorizedComponent) },
  { path: '**', redirectTo: 'auth/login' }
];
