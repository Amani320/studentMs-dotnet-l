import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ShellComponent } from '../../../shared/components/shell.component';
import { DashboardService } from '../../../core/services/api.services';
import { DashboardStats } from '../../../core/models/models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, ShellComponent],
  template: `
  <app-shell [navItems]="nav" pageTitle="Dashboard">
    <div class="stats-grid">
      <div class="stat-card blue">
        <div class="stat-icon">👥</div>
        <div class="stat-val">{{ stats?.totalStudents ?? 0 }}</div>
        <div class="stat-lbl">Total Students</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon">👨‍🏫</div>
        <div class="stat-val">{{ stats?.totalTeachers ?? 0 }}</div>
        <div class="stat-lbl">Total Teachers</div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon">📝</div>
        <div class="stat-val">{{ stats?.totalExams ?? 0 }}</div>
        <div class="stat-lbl">Total Exams</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon">📊</div>
        <div class="stat-val">{{ stats?.totalResults ?? 0 }}</div>
        <div class="stat-lbl">Total Results</div>
      </div>
    </div>

    <div class="quick-links">
      <h3>Quick Actions</h3>
      <div class="link-grid">
        <a routerLink="/admin/students" class="qlink blue">➕ Add Student</a>
        <a routerLink="/admin/teachers" class="qlink purple">➕ Add Teacher</a>
        <a routerLink="/admin/students" class="qlink teal">👥 View Students</a>
        <a routerLink="/admin/users" class="qlink amber">⚙️ Manage Users</a>
      </div>
    </div>
  </app-shell>`,
  styles: [`
    .stats-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:20px; margin-bottom:28px; }
    .stat-card { background:#fff; border-radius:12px; padding:24px; border:1px solid #e4e8f0; }
    .stat-icon { font-size:28px; margin-bottom:12px; }
    .stat-val { font-size:32px; font-weight:800; color:#1a1f36; line-height:1; }
    .stat-lbl { font-size:13px; color:#6b7280; margin-top:4px; }
    .stat-card.blue .stat-val { color:#4361ee; }
    .stat-card.purple .stat-val { color:#7209b7; }
    .stat-card.teal .stat-val { color:#0dbb7c; }
    .stat-card.amber .stat-val { color:#f4a100; }
    .quick-links h3 { font-size:16px; font-weight:700; color:#1a1f36; margin:0 0 16px; }
    .link-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:12px; }
    .qlink { display:block; padding:14px 18px; border-radius:10px; text-decoration:none; font-size:14px; font-weight:600; transition:transform .15s; }
    .qlink:hover { transform:translateY(-2px); }
    .qlink.blue { background:#eef0fd; color:#4361ee; }
    .qlink.purple { background:#fdf4ff; color:#7209b7; }
    .qlink.teal { background:#ecfdf5; color:#0dbb7c; }
    .qlink.amber { background:#fff7ed; color:#f4a100; }
  `]
})
export class AdminDashboardComponent implements OnInit {
  stats?: DashboardStats;
  nav = [
    { label: 'Dashboard', icon: '🏠', route: '/admin/dashboard' },
    { label: 'Students', icon: '👥', route: '/admin/students' },
    { label: 'Teachers', icon: '👨‍🏫', route: '/admin/teachers' },
    { label: 'Users', icon: '⚙️', route: '/admin/users' },
  ];
  constructor(private svc: DashboardService) {}
  ngOnInit() { this.svc.getStats().subscribe(r => { if (r.success) this.stats = r.data; }); }
}
