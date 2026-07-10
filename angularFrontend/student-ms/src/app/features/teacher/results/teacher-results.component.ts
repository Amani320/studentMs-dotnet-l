import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ShellComponent } from '../../../shared/components/shell.component';
import { ResultService, ExamService, StudentService } from '../../../core/services/api.services';
import { ResultDto, ExamDto, StudentDto } from '../../../core/models/models';

@Component({
  selector: 'app-teacher-results',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ShellComponent],
  template: `
  <app-shell [navItems]="nav" pageTitle="Exam Results">
    <div class="toolbar">
      <select class="sel" (change)="filterByExam($event)">
        <option value="">All Exams</option>
        <option *ngFor="let e of exams" [value]="e.id">{{ e.title }} — {{ e.subject }}</option>
      </select>
      <button class="btn-primary" (click)="openForm()">➕ Add Result</button>
    </div>
    <div class="success-msg" *ngIf="successMsg">✅ {{ successMsg }}</div>
    <div class="error-msg" *ngIf="errorMsg">❌ {{ errorMsg }}</div>
    <div class="table-card">
      <table>
        <thead><tr><th>#</th><th>Student</th><th>Exam</th><th>Marks</th><th>Total</th><th>%</th><th>Grade</th><th>Status</th><th>Remarks</th><th>Actions</th></tr></thead>
        <tbody>
          <tr *ngFor="let r of filtered; let i = index">
            <td>{{ i+1 }}</td>
            <td><div class="name-cell"><div class="av">{{ r.studentName[0] }}</div><div><div class="fw600">{{ r.studentName }}</div><div class="sub">{{ r.studentCode }}</div></div></div></td>
            <td>{{ r.examTitle }}</td>
            <td class="fw600">{{ r.marksObtained }}</td>
            <td>{{ r.totalMarks }}</td>
            <td>{{ r.percentage }}%</td>
            <td><span class="grade-badge" [class]="gradeClass(r.grade)">{{ r.grade }}</span></td>
            <td><span class="status-badge" [class.pass]="r.isPassed" [class.fail]="!r.isPassed">{{ r.isPassed ? 'PASS' : 'FAIL' }}</span></td>
            <td class="sub">{{ r.remarks ?? '—' }}</td>
            <td>
              <button class="btn-edit" (click)="openEdit(r)">✏️</button>
              <button class="btn-del" (click)="delete(r)">🗑️</button>
            </td>
          </tr>
          <tr *ngIf="filtered.length === 0"><td colspan="10" class="empty">No results found.</td></tr>
        </tbody>
      </table>
    </div>

    <div class="modal-overlay" *ngIf="showForm" (click)="closeForm()">
      <div class="modal" (click)="$event.stopPropagation()">
        <h3>{{ editingResult ? 'Edit Result' : 'Add Result' }}</h3>
        <form [formGroup]="form" (ngSubmit)="submit()">
          <div class="field mb" *ngIf="!editingResult">
            <label>Student</label>
            <select formControlName="studentId" class="sel-full">
              <option value="">Select student</option>
              <option *ngFor="let s of students" [value]="s.id">{{ s.fullName }} ({{ s.studentCode }})</option>
            </select>
          </div>
          <div class="field mb" *ngIf="!editingResult">
            <label>Exam</label>
            <select formControlName="examId" class="sel-full">
              <option value="">Select exam</option>
              <option *ngFor="let e of exams" [value]="e.id">{{ e.title }} — {{ e.subject }} ({{ e.totalMarks }} marks)</option>
            </select>
          </div>
          <div class="form-row">
            <div class="field"><label>Marks Obtained</label><input formControlName="marksObtained" type="number" /></div>
            <div class="field"><label>Remarks (optional)</label><input formControlName="remarks" /></div>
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
    .toolbar{display:flex;gap:12px;align-items:center;margin-bottom:20px;flex-wrap:wrap}
    .sel{padding:9px 14px;border:1.5px solid #e4e8f0;border-radius:8px;font-size:14px;outline:none;background:#fff}
    .sel-full{width:100%;padding:9px 12px;border:1.5px solid #e4e8f0;border-radius:8px;font-size:14px;outline:none;background:#fff}
    .btn-primary{padding:9px 20px;background:#4361ee;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer}
    .btn-ghost{padding:9px 20px;background:transparent;color:#6b7280;border:1px solid #e4e8f0;border-radius:8px;font-size:14px;cursor:pointer}
    .btn-edit{padding:4px 10px;background:#eef0fd;color:#4361ee;border:none;border-radius:6px;cursor:pointer;margin-right:6px}
    .btn-del{padding:4px 10px;background:#fef2f2;color:#ef4444;border:none;border-radius:6px;cursor:pointer}
    .table-card{background:#fff;border-radius:12px;border:1px solid #e4e8f0;overflow:hidden}
    table{width:100%;border-collapse:collapse}
    th{background:#f8fafc;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:#6b7280;padding:12px 16px;text-align:left}
    td{padding:12px 16px;border-top:1px solid #f1f5f9;font-size:13px}
    tr:hover td{background:#fafbff}
    .name-cell{display:flex;align-items:center;gap:8px}
    .av{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#4361ee,#7209b7);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0}
    .fw600{font-weight:600;color:#1a1f36} .sub{font-size:11px;color:#9ca3af}
    .grade-badge{padding:2px 8px;border-radius:20px;font-size:11px;font-weight:700}
    .grade-a-plus,.grade-a{background:#ecfdf5;color:#065f46}
    .grade-b{background:#eef0fd;color:#4361ee}
    .grade-c,.grade-d{background:#fff7ed;color:#92400e}
    .grade-f{background:#fef2f2;color:#991b1b}
    .status-badge{padding:2px 8px;border-radius:20px;font-size:11px;font-weight:700}
    .status-badge.pass{background:#ecfdf5;color:#065f46} .status-badge.fail{background:#fef2f2;color:#991b1b}
    .empty{text-align:center;color:#9ca3af;padding:40px}
    .success-msg{background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:14px}
    .error-msg{background:#fef2f2;color:#991b1b;border:1px solid #fecaca;border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:14px}
    .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;z-index:200}
    .modal{background:#fff;border-radius:16px;padding:32px;width:100%;max-width:500px}
    .modal h3{font-size:18px;font-weight:700;color:#1a1f36;margin:0 0 24px}
    .form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px}
    .field{display:flex;flex-direction:column;gap:5px} .mb{margin-bottom:16px}
    label{font-size:13px;font-weight:600;color:#1a1f36}
    input{padding:9px 12px;border:1.5px solid #e4e8f0;border-radius:8px;font-size:14px;outline:none}
    input:focus{border-color:#4361ee}
    .modal-actions{display:flex;gap:12px;margin-top:8px}
  `]
})
export class TeacherResultsComponent implements OnInit {
  results: ResultDto[] = []; exams: ExamDto[] = []; students: StudentDto[] = [];
  filtered: ResultDto[] = [];
  showForm = false; editingResult: ResultDto | null = null;
  form!: FormGroup; loading = false; successMsg = ''; errorMsg = '';
  nav = [
    { label: 'Dashboard', icon: '🏠', route: '/teacher/dashboard' },
    { label: 'My Exams', icon: '📝', route: '/teacher/exams' },
    { label: 'Results', icon: '📊', route: '/teacher/results' },
    { label: 'Students', icon: '👥', route: '/teacher/students' },
  ];
  constructor(private resultSvc: ResultService, private examSvc: ExamService, private studentSvc: StudentService, private fb: FormBuilder) {}
  ngOnInit() { this.load(); this.examSvc.getAll().subscribe(r => { if (r.success) this.exams = r.data ?? []; }); this.studentSvc.getAll().subscribe(r => { if (r.success) this.students = r.data ?? []; }); }
  load() { this.resultSvc.getAll().subscribe(r => { if (r.success) { this.results = r.data ?? []; this.filtered = this.results; } }); }
  filterByExam(e: Event) {
    const id = +(e.target as HTMLSelectElement).value;
    this.filtered = id ? this.results.filter(r => r.examId === id) : this.results;
  }
  gradeClass(g: string) { return 'grade-' + g.toLowerCase().replace('+', '-plus'); }
  openForm() { this.editingResult = null; this.form = this.fb.group({ studentId: ['', Validators.required], examId: ['', Validators.required], marksObtained: [0, [Validators.required, Validators.min(0)]], remarks: [''] }); this.showForm = true; this.successMsg = ''; this.errorMsg = ''; }
  openEdit(r: ResultDto) { this.editingResult = r; this.form = this.fb.group({ marksObtained: [r.marksObtained, [Validators.required, Validators.min(0)]], remarks: [r.remarks ?? ''] }); this.showForm = true; this.successMsg = ''; this.errorMsg = ''; }
  closeForm() { this.showForm = false; this.editingResult = null; }
  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const v = this.form.value;
    const obs = this.editingResult
      ? this.resultSvc.update(this.editingResult.id, { marksObtained: v.marksObtained, remarks: v.remarks })
      : this.resultSvc.create({ studentId: +v.studentId, examId: +v.examId, marksObtained: +v.marksObtained, remarks: v.remarks });
    obs.subscribe({
      next: r => { this.loading = false; if (r.success) { this.successMsg = r.message; this.closeForm(); this.load(); } else this.errorMsg = r.message; },
      error: () => { this.loading = false; this.errorMsg = 'Request failed.'; }
    });
  }
  delete(r: ResultDto) { if (!confirm('Delete this result?')) return; this.resultSvc.delete(r.id).subscribe(res => { if (res.success) { this.successMsg = 'Result deleted.'; this.load(); } }); }
}
