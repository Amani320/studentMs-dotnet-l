import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShellComponent } from '../../../shared/components/shell.component';
import { StudentService } from '../../../core/services/api.services';
import { AuthService } from '../../../core/services/auth.service';
import { StudentDto } from '../../../core/models/models';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [CommonModule, ShellComponent],
  template: `
  <app-shell [navItems]="nav" pageTitle="My Profile">
    <div class="profile-card" *ngIf="profile">
      <div class="profile-header">
        <div class="big-avatar">{{ profile.fullName[0] }}</div>
        <div>
          <h2>{{ profile.fullName }}</h2>
          <p>{{ profile.email }}</p>
          <span class="code-badge">{{ profile.studentCode }}</span>
        </div>
      </div>
      <div class="info-grid">
        <div class="info-item"><label>Course</label><span>{{ profile.course }}</span></div>
        <div class="info-item"><label>Phone</label><span>{{ profile.phone ?? 'Not provided' }}</span></div>
        <div class="info-item"><label>Enrollment Date</label><span>{{ profile.enrollmentDate | date:'longDate' }}</span></div>
        <div class="info-item"><label>Date of Birth</label><span>{{ profile.dateOfBirth ? (profile.dateOfBirth | date:'longDate') : 'Not provided' }}</span></div>
        <div class="info-item full"><label>Address</label><span>{{ profile.address ?? 'Not provided' }}</span></div>
      </div>
    </div>
    <div class="loading" *ngIf="!profile">Loading profile…</div>
  </app-shell>`,
  styles: [`
    .profile-card { background:#fff; border-radius:12px; border:1px solid #e4e8f0; overflow:hidden; }
    .profile-header { background:linear-gradient(135deg,#4361ee,#7209b7); padding:32px; display:flex; align-items:center; gap:24px; color:#fff; }
    .big-avatar { width:72px; height:72px; border-radius:50%; background:rgba(255,255,255,.2); display:flex; align-items:center; justify-content:center; font-size:30px; font-weight:800; flex-shrink:0; }
    .profile-header h2 { margin:0 0 4px; font-size:22px; font-weight:700; }
    .profile-header p { margin:0 0 8px; opacity:.85; font-size:14px; }
    .code-badge { background:rgba(255,255,255,.2); padding:4px 12px; border-radius:20px; font-size:12px; font-weight:700; }
    .info-grid { display:grid; grid-template-columns:1fr 1fr; }
    .info-item { padding:20px 24px; border-top:1px solid #f1f5f9; }
    .info-item.full { grid-column:1/-1; }
    label { display:block; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.8px; color:#9ca3af; margin-bottom:6px; }
    span { font-size:15px; font-weight:500; color:#1a1f36; }
    .loading { text-align:center; padding:40px; color:#9ca3af; }
  `]
})
export class StudentProfileComponent implements OnInit {
  profile?: StudentDto;
  nav = [
    { label: 'Dashboard', icon: '🏠', route: '/student/dashboard' },
    { label: 'My Results', icon: '📊', route: '/student/results' },
    { label: 'My Profile', icon: '👤', route: '/student/profile' },
  ];
  constructor(private studentSvc: StudentService, private auth: AuthService) {}
  ngOnInit() {
    this.studentSvc.getByUserId(this.auth.userId).subscribe(r => {
      if (r.success) this.profile = r.data;
    });
  }
}
