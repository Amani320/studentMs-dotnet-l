import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ShellComponent } from '../../../shared/components/shell.component';
import { StudentService } from '../../../core/services/api.services';
import { StudentDto } from '../../../core/models/models';

@Component({
  selector: 'app-admin-students',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ShellComponent],
  template: `
  <app-shell [navItems]="nav" pageTitle="Students">
    <div class="toolbar">
      <input class="search" [(ngModel)]="search" placeholder="🔍 Search students…" [ngModelOptions]="{standalone:true}" />
      <button class="btn-primary" (click)="openForm()">➕ Add Student</button>
    </div>

    <div class="success-msg" *ngIf="successMsg">✅ {{ successMsg }}</div>
    <div class="error-msg" *ngIf="errorMsg">❌ {{ errorMsg }}</div>

    <div class="table-card">
      <table>
        <thead><tr><th>#</th><th>Code</th><th>Name</th><th>Email</th><th>Course</th><th>Enrolled</th><th>Actions</th></tr></thead>
        <tbody>
          <tr *ngFor="let s of filtered; let i = index">
            <td>{{ i+1 }}</td>
            <td><span class="badge">{{ s.studentCode }}</span></td>
            <td><div class="name-cell"><div class="av">{{ s.fullName[0] }}</div>{{ s.fullName }}</div></td>
            <td>{{ s.email }}</td>
            <td>{{ s.course }}</td>
            <td>{{ s.enrollmentDate | date:'mediumDate' }}</td>
            <td>
              <button class="btn-edit" (click)="openForm(s)">✏️</button>
              <button class="btn-del" (click)="delete(s)">🗑️</button>
            </td>
          </tr>
          <tr *ngIf="filtered.length === 0"><td colspan="7" class="empty">No students found.</td></tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div class="modal-overlay" *ngIf="showForm" (click)="closeForm()">
      <div class="modal" (click)="$event.stopPropagation()">
        <h3>{{ editing ? 'Edit Student' : 'Add Student' }}</h3>
        <form [formGroup]="form" (ngSubmit)="submit()">
          <div class="form-row">
            <div class="field"><label>Full Name</label><input formControlName="fullName" /></div>
            <div class="field"><label>Email</label><input formControlName="email" type="email" /></div>
          </div>
          <div class="form-row">
            <div class="field" *ngIf="!editing"><label>Password</label><input formControlName="password" type="password" /></div>
            <div class="field"><label>Course</label><input formControlName="course" /></div>
          </div>
          <div class="form-row">
            <div class="field"><label>Phone</label><input formControlName="phone" /></div>
            <div class="field"><label>Address</label><input formControlName="address" /></div>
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
    .toolbar { display:flex; gap:12px; align-items:center; margin-bottom:20px; flex-wrap:wrap; }
    .search { flex:1; min-width:200px; padding:9px 14px; border:1.5px solid #e4e8f0; border-radius:8px; font-size:14px; outline:none; }
    .btn-primary { padding:9px 20px; background:#4361ee; color:#fff; border:none; border-radius:8px; font-size:14px; font-weight:600; cursor:pointer; }
    .btn-primary:hover:not(:disabled) { background:#3451d1; }
    .btn-primary:disabled { opacity:.6; }
    .btn-ghost { padding:9px 20px; background:transparent; color:#6b7280; border:1px solid #e4e8f0; border-radius:8px; font-size:14px; cursor:pointer; }
    .btn-edit { padding:4px 10px; background:#eef0fd; color:#4361ee; border:none; border-radius:6px; cursor:pointer; margin-right:6px; }
    .btn-del { padding:4px 10px; background:#fef2f2; color:#ef4444; border:none; border-radius:6px; cursor:pointer; }
    .table-card { background:#fff; border-radius:12px; border:1px solid #e4e8f0; overflow:hidden; }
    table { width:100%; border-collapse:collapse; }
    th { background:#f8fafc; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.8px; color:#6b7280; padding:12px 16px; text-align:left; }
    td { padding:13px 16px; border-top:1px solid #f1f5f9; font-size:14px; }
    tr:hover td { background:#fafbff; }
    .badge { background:#eef0fd; color:#4361ee; padding:3px 10px; border-radius:20px; font-size:12px; font-weight:600; }
    .name-cell { display:flex; align-items:center; gap:10px; }
    .av { width:30px; height:30px; border-radius:50%; background:linear-gradient(135deg,#4361ee,#7209b7); color:#fff; display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:700; flex-shrink:0; }
    .empty { text-align:center; color:#9ca3af; padding:40px; }
    .success-msg { background:#ecfdf5; color:#065f46; border:1px solid #a7f3d0; border-radius:8px; padding:10px 14px; margin-bottom:16px; font-size:14px; }
    .error-msg { background:#fef2f2; color:#991b1b; border:1px solid #fecaca; border-radius:8px; padding:10px 14px; margin-bottom:16px; font-size:14px; }
    .modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,.4); display:flex; align-items:center; justify-content:center; z-index:200; }
    .modal { background:#fff; border-radius:16px; padding:32px; width:100%; max-width:540px; }
    .modal h3 { font-size:18px; font-weight:700; color:#1a1f36; margin:0 0 24px; }
    .form-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px; }
    .field { display:flex; flex-direction:column; gap:5px; }
    label { font-size:13px; font-weight:600; color:#1a1f36; }
    input { padding:9px 12px; border:1.5px solid #e4e8f0; border-radius:8px; font-size:14px; outline:none; }
    input:focus { border-color:#4361ee; }
    .modal-actions { display:flex; gap:12px; margin-top:8px; }
  `]
})
export class AdminStudentsComponent implements OnInit {
  students: StudentDto[] = [];
  search = '';
  showForm = false;
  editing: StudentDto | null = null;
  form!: FormGroup;
  loading = false;
  successMsg = '';
  errorMsg = '';

  nav = [
    { label: 'Dashboard', icon: '🏠', route: '/admin/dashboard' },
    { label: 'Students', icon: '👥', route: '/admin/students' },
    { label: 'Teachers', icon: '👨‍🏫', route: '/admin/teachers' },
    { label: 'Users', icon: '⚙️', route: '/admin/users' },
  ];

  constructor(private svc: StudentService, private fb: FormBuilder) {}

  ngOnInit() { this.load(); }
  load() { this.svc.getAll().subscribe(r => { if (r.success) this.students = r.data ?? []; }); }

  get filtered() {
    const s = this.search.toLowerCase();
    return this.students.filter(st =>
      st.fullName.toLowerCase().includes(s) || st.email.toLowerCase().includes(s) || st.course.toLowerCase().includes(s));
  }

  openForm(s?: StudentDto) {
    this.editing = s ?? null;
    this.form = this.fb.group({
      fullName: [s?.fullName ?? '', Validators.required],
      email: [s?.email ?? '', [Validators.required, Validators.email]],
      password: [s ? 'placeholder' : '', s ? [] : Validators.required],
      course: [s?.course ?? '', Validators.required],
      phone: [s?.phone ?? ''],
      address: [s?.address ?? '']
    });
    this.showForm = true;
    this.successMsg = ''; this.errorMsg = '';
  }

  closeForm() { this.showForm = false; this.editing = null; }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const v = this.form.value;
    const obs = this.editing
      ? this.svc.update(this.editing.id, { fullName: v.fullName, email: v.email, course: v.course, phone: v.phone, address: v.address })
      : this.svc.create(v);
    obs.subscribe({
      next: r => {
        this.loading = false;
        if (r.success) { this.successMsg = r.message; this.closeForm(); this.load(); }
        else this.errorMsg = r.message;
      },
      error: () => { this.loading = false; this.errorMsg = 'Request failed.'; }
    });
  }

  delete(s: StudentDto) {
    if (!confirm(`Delete ${s.fullName}?`)) return;
    this.svc.delete(s.id).subscribe(r => {
      if (r.success) { this.successMsg = 'Student deleted.'; this.load(); }
      else this.errorMsg = r.message;
    });
  }
}
