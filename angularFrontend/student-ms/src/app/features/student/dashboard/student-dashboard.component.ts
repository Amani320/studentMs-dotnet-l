import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ShellComponent } from '../../../shared/components/shell.component';
import { StudentService, ResultService } from '../../../core/services/api.services';
import { AuthService } from '../../../core/services/auth.service';
import { StudentDto, ResultDto } from '../../../core/models/models';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, ShellComponent],
  template: `
  <app-shell [navItems]="nav" pageTitle="My Dashboard">
    <div class="welcome-card" *ngIf="profile">
      <div class="w-avatar">{{ profile.fullName[0] }}</div>
      <div>
        <h2>Welcome back, {{ profile.fullName }}! 👋</h2>
        <p>{{ profile.course }} &middot; Student Code: <b>{{ profile.studentCode }}</b></p>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card teal"><div class="stat-icon">📊</div><div class="stat-val">{{ results.length }}</div><div class="stat-lbl">Total Results</div></div>
      <div class="stat-card green"><div class="stat-icon">✅</div><div class="stat-val">{{ passCount }}</div><div class="stat-lbl">Passed</div></div>
      <div class="stat-card red"><div class="stat-icon">❌</div><div class="stat-val">{{ failCount }}</div><div class="stat-lbl">Failed</div></div>
      <div class="stat-card blue"><div class="stat-icon">📈</div><div class="stat-val">{{ avgScore }}%</div><div class="stat-lbl">Avg. Score</div></div>
    </div>

    <div class="recent-card">
      <h3>Recent Results</h3>
      <div class="table-card">
        <table>
          <thead><tr><th>Exam</th><th>Subject</th><th>Marks</th><th>%</th><th>Grade</th><th>Status</th></tr></thead>
          <tbody>
            <tr *ngFor="let r of recentResults">
              <td class="fw600">{{ r.examTitle }}</td>
              <td>{{ r.subject }}</td>
              <td>{{ r.marksObtained }}/{{ r.totalMarks }}</td>
              <td>{{ r.percentage }}%</td>
              <td><span class="grade">{{ r.grade }}</span></td>
              <td><span class="status-badge" [class.pass]="r.isPassed" [class.fail]="!r.isPassed">{{ r.isPassed ? 'PASS' : 'FAIL' }}</span></td>
            </tr>
            <tr *ngIf="results.length === 0"><td colspan="6" class="empty">No results yet.</td></tr>
          </tbody>
        </table>
      </div>
      <a routerLink="/student/results" class="view-all" *ngIf="results.length > 5">View all {{ results.length }} results →</a>
    </div>
  </app-shell>`,
  styles: [`
    .welcome-card { background:linear-gradient(135deg,#4361ee,#7209b7); border-radius:12px; padding:24px; display:flex; align-items:center; gap:20px; margin-bottom:24px; color:#fff; }
    .w-avatar { width:56px; height:56px; border-radius:50%; background:rgba(255,255,255,.2); display:flex; align-items:center; justify-content:center; font-size:24px; font-weight:800; flex-shrink:0; }
    .welcome-card h2 { margin:0 0 4px; font-size:20px; font-weight:700; }
    .welcome-card p { margin:0; opacity:.85; font-size:14px; }
    .stats-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:16px; margin-bottom:24px; }
    .stat-card { background:#fff; border-radius:12px; padding:20px; border:1px solid #e4e8f0; }
    .stat-icon { font-size:24px; margin-bottom:10px; }
    .stat-val { font-size:28px; font-weight:800; line-height:1; }
    .stat-lbl { font-size:12px; color:#6b7280; margin-top:4px; }
    .stat-card.teal .stat-val { color:#0dbb7c; } .stat-card.green .stat-val { color:#059669; }
    .stat-card.red .stat-val { color:#ef4444; } .stat-card.blue .stat-val { color:#4361ee; }
    .recent-card h3 { font-size:16px; font-weight:700; color:#1a1f36; margin:0 0 14px; }
    .table-card { background:#fff; border-radius:12px; border:1px solid #e4e8f0; overflow:hidden; }
    table { width:100%; border-collapse:collapse; }
    th { background:#f8fafc; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.8px; color:#6b7280; padding:12px 16px; text-align:left; }
    td { padding:12px 16px; border-top:1px solid #f1f5f9; font-size:14px; }
    .fw600 { font-weight:600; color:#1a1f36; }
    .grade { background:#eef0fd; color:#4361ee; padding:2px 8px; border-radius:20px; font-size:12px; font-weight:700; }
    .status-badge { padding:2px 8px; border-radius:20px; font-size:11px; font-weight:700; }
    .status-badge.pass { background:#ecfdf5; color:#065f46; } .status-badge.fail { background:#fef2f2; color:#991b1b; }
    .empty { text-align:center; color:#9ca3af; padding:32px; }
    .view-all { display:block; margin-top:12px; text-align:center; color:#4361ee; font-size:13px; font-weight:600; text-decoration:none; }
  `]
})
export class StudentDashboardComponent implements OnInit {
  profile?: StudentDto;
  results: ResultDto[] = [];
  recentResults: ResultDto[] = [];
  passCount = 0;
  failCount = 0;
  avgScore = 0;

  nav = [
    { label: 'Dashboard', icon: '🏠', route: '/student/dashboard' },
    { label: 'My Results', icon: '📊', route: '/student/results' },
    { label: 'My Profile', icon: '👤', route: '/student/profile' },
  ];

  constructor(
    private studentSvc: StudentService,
    private resultSvc: ResultService,
    private auth: AuthService
  ) {}

  ngOnInit() {
    this.studentSvc.getByUserId(this.auth.userId).subscribe(r => {
      if (r.success && r.data) {
        this.profile = r.data;
        this.resultSvc.getByStudent(r.data.id).subscribe(res => {
          if (res.success) {
            this.results = res.data ?? [];
            this.recentResults = this.results.slice(0, 5);
            this.passCount = this.results.filter(x => x.isPassed).length;
            this.failCount = this.results.filter(x => !x.isPassed).length;
            this.avgScore = this.results.length
              ? Math.round(this.results.reduce((a, x) => a + x.percentage, 0) / this.results.length)
              : 0;
          }
        });
      }
    });
  }
}
