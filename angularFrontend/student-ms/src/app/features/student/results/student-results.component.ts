import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShellComponent } from '../../../shared/components/shell.component';
import { StudentService, ResultService } from '../../../core/services/api.services';
import { AuthService } from '../../../core/services/auth.service';
import { ResultDto } from '../../../core/models/models';

@Component({
  selector: 'app-student-results',
  standalone: true,
  imports: [CommonModule, ShellComponent],
  template: `
  <app-shell [navItems]="nav" pageTitle="My Results">
    <div class="summary" *ngIf="results.length">
      <div class="s-card"><span>Total</span><b>{{ results.length }}</b></div>
      <div class="s-card green"><span>Passed</span><b>{{ passCount }}</b></div>
      <div class="s-card red"><span>Failed</span><b>{{ failCount }}</b></div>
      <div class="s-card blue"><span>Avg Score</span><b>{{ avgScore }}%</b></div>
    </div>
    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>#</th><th>Exam</th><th>Subject</th><th>Date</th>
            <th>Marks</th><th>Total</th><th>%</th><th>Grade</th><th>Status</th><th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let r of results; let i = index">
            <td>{{ i+1 }}</td>
            <td class="fw600">{{ r.examTitle }}</td>
            <td>{{ r.subject }}</td>
            <td>{{ r.createdAt | date:'mediumDate' }}</td>
            <td class="fw600">{{ r.marksObtained }}</td>
            <td>{{ r.totalMarks }}</td>
            <td>{{ r.percentage }}%</td>
            <td><span class="grade-badge">{{ r.grade }}</span></td>
            <td><span class="status-badge" [class.pass]="r.isPassed" [class.fail]="!r.isPassed">{{ r.isPassed ? 'PASS' : 'FAIL' }}</span></td>
            <td class="sub">{{ r.remarks ?? '—' }}</td>
          </tr>
          <tr *ngIf="results.length === 0">
            <td colspan="10" class="empty">No results yet. Check back after your exams.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </app-shell>`,
  styles: [`
    .summary { display:flex; gap:12px; margin-bottom:20px; flex-wrap:wrap; }
    .s-card { background:#fff; border:1px solid #e4e8f0; border-radius:10px; padding:14px 20px; display:flex; flex-direction:column; gap:4px; min-width:100px; }
    .s-card span { font-size:11px; color:#6b7280; font-weight:600; text-transform:uppercase; letter-spacing:.5px; }
    .s-card b { font-size:22px; font-weight:800; color:#1a1f36; }
    .s-card.green b { color:#0dbb7c; } .s-card.red b { color:#ef4444; } .s-card.blue b { color:#4361ee; }
    .table-card { background:#fff; border-radius:12px; border:1px solid #e4e8f0; overflow:auto; }
    table { width:100%; border-collapse:collapse; }
    th { background:#f8fafc; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.8px; color:#6b7280; padding:12px 16px; text-align:left; white-space:nowrap; }
    td { padding:12px 16px; border-top:1px solid #f1f5f9; font-size:13px; }
    tr:hover td { background:#fafbff; }
    .fw600 { font-weight:600; color:#1a1f36; } .sub { color:#9ca3af; font-size:12px; }
    .grade-badge { background:#eef0fd; color:#4361ee; padding:2px 8px; border-radius:20px; font-size:12px; font-weight:700; }
    .status-badge { padding:2px 8px; border-radius:20px; font-size:11px; font-weight:700; }
    .status-badge.pass { background:#ecfdf5; color:#065f46; } .status-badge.fail { background:#fef2f2; color:#991b1b; }
    .empty { text-align:center; color:#9ca3af; padding:40px; }
  `]
})
export class StudentResultsComponent implements OnInit {
  results: ResultDto[] = [];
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
        this.resultSvc.getByStudent(r.data.id).subscribe(res => {
          if (res.success) {
            this.results = res.data ?? [];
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
