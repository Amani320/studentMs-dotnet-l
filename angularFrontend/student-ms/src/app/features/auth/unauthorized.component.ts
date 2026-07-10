import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  template: `
  <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:Inter,sans-serif;background:#f5f7ff;">
    <div style="text-align:center;">
      <div style="font-size:64px;">🚫</div>
      <h2 style="font-size:24px;color:#1a1f36;">Access Denied</h2>
      <p style="color:#6b7280;">You do not have permission to view this page.</p>
      <button (click)="back()" style="padding:10px 24px;background:#4361ee;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:14px;font-weight:600;">Go Back</button>
    </div>
  </div>`,
  imports: []
})
export class UnauthorizedComponent {
  constructor(private router: Router) {}
  back() { this.router.navigate(['/auth/login']); }
}
