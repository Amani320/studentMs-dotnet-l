import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ShellComponent } from '../../../shared/components/shell.component';
import { ExamService, ResultService, StudentService } from '../../../core/services/api.services';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, ShellComponent],
  template: `
  <app-shell [navItems]="nav" pageTitle="Teacher Dashboard">
    <div class="stats-grid">
      <div class="stat-card blue"><div class="stat-icon">👥</div><div class="stat-val">{{ totalStudents }}</div><div class="stat-lbl">Total Students</div></div>
      <div class="stat-card purple"><div class="stat-icon">📝</div><div class="stat-val">{{ myExams }}</div><div class="stat-lbl">My Exams</div></div>
      <div class="stat-card teal"><div class="stat-icon">📊</div><div class="stat-val">{{ totalResults }}</div><div class="stat-lbl">Results Entered</div></div>
    </div>
    <div class="quick-links">
      <h3>Quick Actions</h3>
      <div class="link-grid">
        <a routerLink="/teacher/exams" class="qlink purple">📝 Manage Exams</a>
        <a routerLink="/teacher/results" class="qlink teal">📊 Enter Results</a>
        <a routerLink="/teacher/students" class="qlink blue">👥 View Students</a>
      </div>
    </div>
  </app-shell>`,
  styles: [`
    .stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px;margin-bottom:28px}
    .stat-card{background:#fff;border-radius:12px;padding:24px;border:1px solid #e4e8f0}
    .stat-icon{font-size:28px;margin-bottom:12px}
    .stat-val{font-size:32px;font-weight:800;color:#1a1f36;line-height:1}
    .stat-lbl{font-size:13px;color:#6b7280;margin-top:4px}
    .stat-card.blue .stat-val{color:#4361ee} .stat-card.purple .stat-val{color:#7209b7} .stat-card.teal .stat-val{color:#0dbb7c}
    .quick-links h3{font-size:16px;font-weight:700;color:#1a1f36;margin:0 0 16px}
    .link-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}
    .qlink{display:block;padding:14px 18px;border-radius:10px;text-decoration:none;font-size:14px;font-weight:600;transition:transform .15s}
    .qlink:hover{transform:translateY(-2px)}
    .qlink.blue{background:#eef0fd;color:#4361ee} .qlink.purple{background:#fdf4ff;color:#7209b7} .qlink.teal{background:#ecfdf5;color:#0dbb7c}
  `]
})
export class TeacherDashboardComponent implements OnInit {
  totalStudents = 0; myExams = 0; totalResults = 0;
  nav = [
    { label: 'Dashboard', icon: '🏠', route: '/teacher/dashboard' },
    { label: 'My Exams', icon: '📝', route: '/teacher/exams' },
    { label: 'Results', icon: '📊', route: '/teacher/results' },
    { label: 'Students', icon: '👥', route: '/teacher/students' },
  ];
  constructor(private examSvc: ExamService, private resultSvc: ResultService, private studentSvc: StudentService, private auth: AuthService) {}
  ngOnInit() {
    this.studentSvc.getAll().subscribe(r => { if (r.success) this.totalStudents = r.data?.length ?? 0; });
    this.examSvc.getAll().subscribe(r => { if (r.success) this.myExams = r.data?.length ?? 0; });
    this.resultSvc.getAll().subscribe(r => { if (r.success) this.totalResults = r.data?.length ?? 0; });
  }
}
