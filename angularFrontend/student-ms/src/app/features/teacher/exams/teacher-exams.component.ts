import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ShellComponent } from '../../../shared/components/shell.component';
import { ExamService } from '../../../core/services/api.services';
import { ExamDto } from '../../../core/models/models';

@Component({
  selector: 'app-teacher-exams',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ShellComponent],
  template: `
  <app-shell [navItems]="nav" pageTitle="My Exams">
    <div class="toolbar">
      <button class="btn-primary" (click)="openForm()">➕ Create Exam</button>
    </div>
    <div class="success-msg" *ngIf="successMsg">✅ {{ successMsg }}</div>
    <div class="error-msg" *ngIf="errorMsg">❌ {{ errorMsg }}</div>
    <div class="table-card">
      <table>
        <thead><tr><th>#</th><th>Title</th><th>Subject</th><th>Date</th><th>Total</th><th>Pass</th><th>Actions</th></tr></thead>
        <tbody>
          <tr *ngFor="let e of exams; let i = index">
            <td>{{ i+1 }}</td>
            <td class="fw600">{{ e.title }}</td>
            <td><span class="badge">{{ e.subject }}</span></td>
            <td>{{ e.examDate | date:'mediumDate' }}</td>
            <td>{{ e.totalMarks }}</td>
            <td>{{ e.passingMarks }}</td>
            <td>
              <button class="btn-edit" (click)="openForm(e)">✏️</button>
              <button class="btn-del" (click)="delete(e)">🗑️</button>
            </td>
          </tr>
          <tr *ngIf="exams.length === 0"><td colspan="7" class="empty">No exams yet. Create one!</td></tr>
        </tbody>
      </table>
    </div>
    <div class="modal-overlay" *ngIf="showForm" (click)="closeForm()">
      <div class="modal" (click)="$event.stopPropagation()">
        <h3>{{ editing ? 'Edit Exam' : 'Create Exam' }}</h3>
        <form [formGroup]="form" (ngSubmit)="submit()">
          <div class="form-row">
            <div class="field"><label>Title</label><input formControlName="title" /></div>
            <div class="field"><label>Subject</label><input formControlName="subject" /></div>
          </div>
          <div class="field mb"><label>Description</label><input formControlName="description" /></div>
          <div class="form-row">
            <div class="field"><label>Exam Date</label><input formControlName="examDate" type="date" /></div>
            <div class="field"><label>Total Marks</label><input formControlName="totalMarks" type="number" /></div>
            <div class="field"><label>Passing Marks</label><input formControlName="passingMarks" type="number" /></div>
          </div>
          <div class="modal-actions">
            <button type="submit" class="btn-primary" [disabled]="loading">{{ loading ? 'Saving…' : 'Save' }}</button>
            <button type="button" class="btn-ghost" (click)="closeForm()">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </app-shell>`,
  styles: [`
    .toolbar{margin-bottom:20px}
    .btn-primary{padding:9px 20px;background:#4361ee;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer}
    .btn-primary:hover:not(:disabled){background:#3451d1} .btn-primary:disabled{opacity:.6}
    .btn-ghost{padding:9px 20px;background:transparent;color:#6b7280;border:1px solid #e4e8f0;border-radius:8px;font-size:14px;cursor:pointer}
    .btn-edit{padding:4px 10px;background:#eef0fd;color:#4361ee;border:none;border-radius:6px;cursor:pointer;margin-right:6px}
    .btn-del{padding:4px 10px;background:#fef2f2;color:#ef4444;border:none;border-radius:6px;cursor:pointer}
    .table-card{background:#fff;border-radius:12px;border:1px solid #e4e8f0;overflow:hidden}
    table{width:100%;border-collapse:collapse}
    th{background:#f8fafc;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:#6b7280;padding:12px 16px;text-align:left}
    td{padding:13px 16px;border-top:1px solid #f1f5f9;font-size:14px}
    tr:hover td{background:#fafbff}
    .fw600{font-weight:600;color:#1a1f36}
    .badge{background:#fdf4ff;color:#7209b7;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600}
    .empty{text-align:center;color:#9ca3af;padding:40px}
    .success-msg{background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:14px}
    .error-msg{background:#fef2f2;color:#991b1b;border:1px solid #fecaca;border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:14px}
    .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;z-index:200}
    .modal{background:#fff;border-radius:16px;padding:32px;width:100%;max-width:560px}
    .modal h3{font-size:18px;font-weight:700;color:#1a1f36;margin:0 0 24px}
    .form-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:16px}
    .field{display:flex;flex-direction:column;gap:5px} .mb{margin-bottom:16px}
    label{font-size:13px;font-weight:600;color:#1a1f36}
    input{padding:9px 12px;border:1.5px solid #e4e8f0;border-radius:8px;font-size:14px;outline:none}
    input:focus{border-color:#4361ee}
    .modal-actions{display:flex;gap:12px;margin-top:8px}
  `]
})
export class TeacherExamsComponent implements OnInit {
  exams: ExamDto[] = [];
  showForm = false; editing: ExamDto | null = null;
  form!: FormGroup; loading = false; successMsg = ''; errorMsg = '';
  nav = [
    { label: 'Dashboard', icon: '🏠', route: '/teacher/dashboard' },
    { label: 'My Exams', icon: '📝', route: '/teacher/exams' },
    { label: 'Results', icon: '📊', route: '/teacher/results' },
    { label: 'Students', icon: '👥', route: '/teacher/students' },
  ];
  constructor(private svc: ExamService, private fb: FormBuilder) {}
  ngOnInit() { this.load(); }
  load() { this.svc.getAll().subscribe(r => { if (r.success) this.exams = r.data ?? []; }); }
  openForm(e?: ExamDto) {
    this.editing = e ?? null;
    this.form = this.fb.group({
      title: [e?.title ?? '', Validators.required],
      subject: [e?.subject ?? '', Validators.required],
      description: [e?.description ?? ''],
      examDate: [e ? e.examDate.split('T')[0] : '', Validators.required],
      totalMarks: [e?.totalMarks ?? 100, [Validators.required, Validators.min(1)]],
      passingMarks: [e?.passingMarks ?? 40, [Validators.required, Validators.min(1)]]
    });
    this.showForm = true; this.successMsg = ''; this.errorMsg = '';
  }
  closeForm() { this.showForm = false; this.editing = null; }
  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const v = this.form.value;
    const obs = this.editing ? this.svc.update(this.editing.id, v) : this.svc.create(v);
    obs.subscribe({
      next: r => { this.loading = false; if (r.success) { this.successMsg = r.message; this.closeForm(); this.load(); } else this.errorMsg = r.message; },
      error: () => { this.loading = false; this.errorMsg = 'Request failed.'; }
    });
  }
  delete(e: ExamDto) {
    if (!confirm(`Delete exam "${e.title}"?`)) return;
    this.svc.delete(e.id).subscribe(r => { if (r.success) { this.successMsg = 'Exam deleted.'; this.load(); } });
  }
}
