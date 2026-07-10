import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  { path: 'dashboard', loadComponent: () => import('./dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent) },
  { path: 'students', loadComponent: () => import('./students/admin-students.component').then(m => m.AdminStudentsComponent) },
  { path: 'teachers', loadComponent: () => import('./teachers/admin-teachers.component').then(m => m.AdminTeachersComponent) },
  { path: 'users', loadComponent: () => import('./users/admin-users.component').then(m => m.AdminUsersComponent) },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];
