import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
  <div class="login-page">
    <div class="login-card">
      <div class="brand">
        <div class="brand-icon">🎓</div>
        <h1>Student MS</h1>
        <p>Sign in to your account</p>
      </div>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <div class="field">
          <label>Email</label>
          <input formControlName="email" type="email" placeholder="admin&#64;sms.com" />
          <span class="err" *ngIf="form.get('email')?.touched && form.get('email')?.invalid">Valid email required</span>
        </div>
        <div class="field">
          <label>Password</label>
          <input formControlName="password" type="password" placeholder="••••••••" />
          <span class="err" *ngIf="form.get('password')?.touched && form.get('password')?.invalid">Password required</span>
        </div>
        <div class="alert-err" *ngIf="error">{{ error }}</div>
        <button type="submit" [disabled]="loading">
          {{ loading ? 'Signing in…' : 'Sign In' }}
        </button>
      </form>
      <div class="hint">
        <b>Admin:</b> admin&#64;sms.com / Admin&#64;123
      </div>
    </div>
  </div>`,
  styles: [`
    .login-page { min-height:100vh; background:linear-gradient(135deg,#4361ee,#7209b7); display:flex; align-items:center; justify-content:center; font-family:'Inter',sans-serif; }
    .login-card { background:#fff; border-radius:16px; padding:40px; width:100%; max-width:400px; box-shadow:0 20px 60px rgba(0,0,0,.2); }
    .brand { text-align:center; margin-bottom:32px; }
    .brand-icon { font-size:48px; }
    h1 { font-size:24px; font-weight:800; color:#1a1f36; margin:8px 0 4px; }
    p { color:#6b7280; font-size:14px; }
    .field { margin-bottom:18px; }
    label { display:block; font-size:13px; font-weight:600; color:#1a1f36; margin-bottom:6px; }
    input { width:100%; padding:10px 14px; border:1.5px solid #e4e8f0; border-radius:8px; font-size:14px; outline:none; box-sizing:border-box; transition:border-color .15s; }
    input:focus { border-color:#4361ee; }
    .err { color:#ef4444; font-size:12px; margin-top:4px; display:block; }
    .alert-err { background:#fef2f2; color:#991b1b; border:1px solid #fecaca; padding:10px 14px; border-radius:8px; font-size:13px; margin-bottom:16px; }
    button { width:100%; padding:12px; background:#4361ee; color:#fff; border:none; border-radius:8px; font-size:15px; font-weight:600; cursor:pointer; transition:background .15s; }
    button:hover:not(:disabled) { background:#3451d1; }
    button:disabled { opacity:.6; cursor:not-allowed; }
    .hint { margin-top:20px; padding:12px; background:#f5f7ff; border-radius:8px; font-size:12px; color:#6b7280; text-align:center; }
  `]
})
export class LoginComponent {
  form: FormGroup;
  loading = false;
  error = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
    if (this.auth.isLoggedIn) this.redirect();
  }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true; this.error = '';
    this.auth.login(this.form.value).subscribe({
      next: res => {
        this.loading = false;
        if (res.success) this.redirect();
        else this.error = res.message;
      },
      error: () => { this.loading = false; this.error = 'Connection failed. Is the API running?'; }
    });
  }

  private redirect() {
    const role = this.auth.role;
    if (role === 'Admin') this.router.navigate(['/admin/dashboard']);
    else if (role === 'Teacher') this.router.navigate(['/teacher/dashboard']);
    else this.router.navigate(['/student/dashboard']);
  }
}
