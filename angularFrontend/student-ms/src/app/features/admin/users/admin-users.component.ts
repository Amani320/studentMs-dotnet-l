import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShellComponent } from '../../../shared/components/shell.component';
import { UserService } from '../../../core/services/api.services';
import { UserDto } from '../../../core/models/models';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, ShellComponent],
  template: `
  <app-shell [navItems]="nav" pageTitle="User Management">
    <div class="success-msg" *ngIf="msg">✅ {{ msg }}</div>
    <div class="table-card">
      <table>
        <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
        <tbody>
          <tr *ngFor="let u of users; let i = index">
            <td>{{ i+1 }}</td>
            <td><div class="name-cell"><div class="av">{{ u.fullName[0] }}</div>{{ u.fullName }}</div></td>
            <td>{{ u.email }}</td>
            <td><span class="role-badge" [class]="u.role.toLowerCase()">{{ u.role }}</span></td>
            <td><span class="status-badge" [class.active]="u.isActive" [class.inactive]="!u.isActive">{{ u.isActive ? 'Active' : 'Inactive' }}</span></td>
            <td>{{ u.createdAt | date:'mediumDate' }}</td>
            <td>
              <button class="btn-toggle" (click)="toggle(u)">{{ u.isActive ? '🔒 Deactivate' : '🔓 Activate' }}</button>
              <button class="btn-del" (click)="delete(u)" *ngIf="u.id !== 1">🗑️</button>
            </td>
          </tr>
          <tr *ngIf="users.length === 0"><td colspan="7" class="empty">No users found.</td></tr>
        </tbody>
      </table>
    </div>
  </app-shell>`,
  styles: [`
    .table-card{background:#fff;border-radius:12px;border:1px solid #e4e8f0;overflow:hidden}
    table{width:100%;border-collapse:collapse}
    th{background:#f8fafc;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:#6b7280;padding:12px 16px;text-align:left}
    td{padding:13px 16px;border-top:1px solid #f1f5f9;font-size:14px}
    tr:hover td{background:#fafbff}
    .name-cell{display:flex;align-items:center;gap:10px}
    .av{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#4361ee,#7209b7);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0}
    .role-badge{padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600}
    .role-badge.admin{background:#fef3c7;color:#92400e}
    .role-badge.teacher{background:#fdf4ff;color:#7209b7}
    .role-badge.student{background:#eef0fd;color:#4361ee}
    .status-badge{padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600}
    .status-badge.active{background:#ecfdf5;color:#065f46}
    .status-badge.inactive{background:#fef2f2;color:#991b1b}
    .btn-toggle{padding:4px 12px;background:#f5f7ff;color:#4361ee;border:1px solid #e4e8f0;border-radius:6px;cursor:pointer;font-size:12px;margin-right:6px}
    .btn-del{padding:4px 10px;background:#fef2f2;color:#ef4444;border:none;border-radius:6px;cursor:pointer}
    .empty{text-align:center;color:#9ca3af;padding:40px}
    .success-msg{background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:14px}
  `]
})
export class AdminUsersComponent implements OnInit {
  users: UserDto[] = [];
  msg = '';
  nav = [
    { label: 'Dashboard', icon: '🏠', route: '/admin/dashboard' },
    { label: 'Students', icon: '👥', route: '/admin/students' },
    { label: 'Teachers', icon: '👨‍🏫', route: '/admin/teachers' },
    { label: 'Users', icon: '⚙️', route: '/admin/users' },
  ];
  constructor(private svc: UserService) {}
  ngOnInit() { this.load(); }
  load() { this.svc.getAll().subscribe(r => { if (r.success) this.users = r.data ?? []; }); }
  toggle(u: UserDto) {
    this.svc.toggle(u.id).subscribe(r => { if (r.success) { this.msg = r.message; this.load(); } });
  }
  delete(u: UserDto) {
    if (!confirm(`Delete user ${u.fullName}? This cannot be undone.`)) return;
    this.svc.delete(u.id).subscribe(r => { if (r.success) { this.msg = 'User deleted.'; this.load(); } });
  }
}
