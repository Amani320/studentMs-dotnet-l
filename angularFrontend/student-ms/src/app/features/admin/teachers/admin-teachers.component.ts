import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ShellComponent } from '../../../shared/components/shell.component';
import { TeacherService } from '../../../core/services/api.services';
import { TeacherDto } from '../../../core/models/models';

@Component({
  selector: 'app-admin-teachers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ShellComponent],
  template: `
  <app-shell [navItems]="nav" pageTitle="Teachers">
    <div class="toolbar">
      <input class="search" [(ngModel)]="search" placeholder="🔍 Search teachers…" [ngModelOptions]="{standalone:true}" />
      <button class="btn-primary" (click)="openForm()">➕ Add Teacher</button>
    </div>
    <div class="success-msg" *ngIf="successMsg">✅ {{ successMsg }}</div>
    <div class="error-msg" *ngIf="errorMsg">❌ {{ errorMsg }}</div>
    <div class="table-card">
      <table>
        <thead><tr><th>#</th><th>Code</th><th>Name</th><th>Email</th><th>Department</th><th>Phone</th><th>Joined</th><th>Actions</th></tr></thead>
        <tbody>
          <tr *ngFor="let t of filtered; let i = index">
            <td>{{ i+1 }}</td>
            <td><span class="badge purple">{{ t.teacherCode }}</span></td>
            <td><div class="name-cell"><div class="av purple">{{ t.fullName[0] }}</div>{{ t.fullName }}</div></td>
            <td>{{ t.email }}</td>
            <td>{{ t.department }}</td>
            <td>{{ t.phone ?? '—' }}</td>
            <td>{{ t.joinDate | date:'mediumDate' }}</td>
            <td>
              <button class="btn-edit" (click)="openForm(t)">✏️</button>
              <button class="btn-del" (click)="delete(t)">🗑️</button>
            </td>
          </tr>
          <tr *ngIf="filtered.length === 0"><td colspan="8" class="empty">No teachers found.</td></tr>
        </tbody>
      </table>
    </div>
    <div class="modal-overlay" *ngIf="showForm" (click)="closeForm()">
      <div class="modal" (click)="$event.stopPropagation()">
        <h3>{{ editing ? 'Edit Teacher' : 'Add Teacher' }}</h3>
        <form [formGroup]="form" (ngSubmit)="submit()">
          <div class="form-row">
            <div class="field"><label>Full Name</label><input formControlName="fullName" /></div>
            <div class="field"><label>Email</label><input formControlName="email" type="email" /></div>
          </div>
          <div class="form-row">
            <div class="field" *ngIf="!editing"><label>Password</label><input formControlName="password" type="password" /></div>
            <div class="field"><label>Department</label><input formControlName="department" /></div>
            <div class="field"><label>Phone</label><input formControlName="phone" /></div>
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
    .search{flex:1;min-width:200px;padding:9px 14px;border:1.5px solid #e4e8f0;border-radius:8px;font-size:14px;outline:none}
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
    .badge{padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;background:#eef0fd;color:#4361ee}
    .badge.purple{background:#fdf4ff;color:#7209b7}
    .name-cell{display:flex;align-items:center;gap:10px}
    .av{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#4361ee,#7209b7);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0}
    .av.purple{background:linear-gradient(135deg,#7209b7,#f72585)}
    .empty{text-align:center;color:#9ca3af;padding:40px}
    .success-msg{background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:14px}
    .error-msg{background:#fef2f2;color:#991b1b;border:1px solid #fecaca;border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:14px}
    .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;z-index:200}
    .modal{background:#fff;border-radius:16px;padding:32px;width:100%;max-width:540px}
    .modal h3{font-size:18px;font-weight:700;color:#1a1f36;margin:0 0 24px}
    .form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px}
    .field{display:flex;flex-direction:column;gap:5px}
    label{font-size:13px;font-weight:600;color:#1a1f36}
    input{padding:9px 12px;border:1.5px solid #e4e8f0;border-radius:8px;font-size:14px;outline:none}
    input:focus{border-color:#4361ee}
    .modal-actions{display:flex;gap:12px;margin-top:8px}
  `]
})
export class AdminTeachersComponent implements OnInit {
  teachers: TeacherDto[] = [];
  search = '';
  showForm = false;
  editing: TeacherDto | null = null;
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
  constructor(private svc: TeacherService, private fb: FormBuilder) {}
  ngOnInit() { this.load(); }
  load() { this.svc.getAll().subscribe(r => { if (r.success) this.teachers = r.data ?? []; }); }
  get filtered() {
    const s = this.search.toLowerCase();
    return this.teachers.filter(t => t.fullName.toLowerCase().includes(s) || t.department.toLowerCase().includes(s));
  }
  openForm(t?: TeacherDto) {
    this.editing = t ?? null;
    this.form = this.fb.group({
      fullName: [t?.fullName ?? '', Validators.required],
      email: [t?.email ?? '', [Validators.required, Validators.email]],
      password: ['', t ? [] : Validators.required],
      department: [t?.department ?? '', Validators.required],
      phone: [t?.phone ?? '']
    });
    this.showForm = true; this.successMsg = ''; this.errorMsg = '';
  }
  closeForm() { this.showForm = false; this.editing = null; }
  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const v = this.form.value;
    const obs = this.editing
      ? this.svc.update(this.editing.id, { fullName: v.fullName, email: v.email, department: v.department, phone: v.phone })
      : this.svc.create(v);
    obs.subscribe({
      next: r => { this.loading = false; if (r.success) { this.successMsg = r.message; this.closeForm(); this.load(); } else this.errorMsg = r.message; },
      error: () => { this.loading = false; this.errorMsg = 'Request failed.'; }
    });
  }
  delete(t: TeacherDto) {
    if (!confirm(`Delete ${t.fullName}?`)) return;
    this.svc.delete(t.id).subscribe(r => { if (r.success) { this.successMsg = 'Teacher deleted.'; this.load(); } });
  }
}
