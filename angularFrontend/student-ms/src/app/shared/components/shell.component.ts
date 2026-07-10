import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

export interface NavItem { label: string; icon: string; route: string; }

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
  <div class="shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-icon">🎓</div>
        <div>
          <div class="brand-name">Student MS</div>
          <div class="brand-role">{{ auth.role }}</div>
        </div>
      </div>
      <nav class="nav">
        <div class="nav-label">MENU</div>
        <a *ngFor="let item of navItems" [routerLink]="item.route" routerLinkActive="active" class="nav-item">
          <span class="nav-icon">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </a>
      </nav>
      <div class="sidebar-footer">
        <div class="user-info">
          <div class="avatar">{{ auth.currentUser?.fullName?.[0] }}</div>
          <div>
            <div class="uname">{{ auth.currentUser?.fullName }}</div>
            <div class="uemail">{{ auth.currentUser?.email }}</div>
          </div>
        </div>
        <button class="logout-btn" (click)="auth.logout()">Sign Out</button>
      </div>
    </aside>
    <div class="main">
      <div class="topbar">
        <h2 class="page-title">{{ pageTitle }}</h2>
      </div>
      <div class="content">
        <ng-content />
      </div>
    </div>
  </div>`,
  styles: [`
    * { box-sizing:border-box; }
    .shell { display:flex; min-height:100vh; font-family:'Inter',sans-serif; background:#f5f7ff; }
    .sidebar { width:240px; background:#fff; border-right:1px solid #e4e8f0; display:flex; flex-direction:column; position:fixed; height:100vh; z-index:100; }
    .brand { display:flex; align-items:center; gap:10px; padding:24px 20px 16px; border-bottom:1px solid #e4e8f0; }
    .brand-icon { font-size:28px; }
    .brand-name { font-weight:800; font-size:16px; color:#1a1f36; }
    .brand-role { font-size:11px; color:#4361ee; font-weight:600; text-transform:uppercase; letter-spacing:.5px; }
    .nav { flex:1; padding:16px 12px; overflow-y:auto; }
    .nav-label { font-size:10px; font-weight:700; letter-spacing:1px; color:#9ca3af; padding:0 8px 8px; }
    .nav-item { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:8px; color:#6b7280; text-decoration:none; font-size:14px; font-weight:500; margin-bottom:2px; transition:all .15s; }
    .nav-item:hover { background:#eef0fd; color:#4361ee; }
    .nav-item.active { background:#eef0fd; color:#4361ee; font-weight:600; }
    .nav-icon { font-size:18px; width:22px; text-align:center; }
    .sidebar-footer { padding:16px; border-top:1px solid #e4e8f0; }
    .user-info { display:flex; align-items:center; gap:10px; margin-bottom:12px; }
    .avatar { width:34px; height:34px; border-radius:50%; background:linear-gradient(135deg,#4361ee,#7209b7); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:14px; flex-shrink:0; }
    .uname { font-size:13px; font-weight:600; color:#1a1f36; }
    .uemail { font-size:11px; color:#9ca3af; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:140px; }
    .logout-btn { width:100%; padding:8px; background:#fef2f2; color:#ef4444; border:1px solid #fecaca; border-radius:8px; cursor:pointer; font-size:13px; font-weight:600; transition:all .15s; }
    .logout-btn:hover { background:#ef4444; color:#fff; }
    .main { margin-left:240px; flex:1; display:flex; flex-direction:column; min-height:100vh; }
    .topbar { background:#fff; border-bottom:1px solid #e4e8f0; padding:0 32px; height:60px; display:flex; align-items:center; position:sticky; top:0; z-index:50; }
    .page-title { font-size:18px; font-weight:700; color:#1a1f36; margin:0; }
    .content { padding:28px 32px; }
  `]
})
export class ShellComponent {
  @Input() navItems: NavItem[] = [];
  @Input() pageTitle = '';
  auth = inject(AuthService);
}
