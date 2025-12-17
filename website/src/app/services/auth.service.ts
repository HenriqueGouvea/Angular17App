import { Injectable, signal, inject, PLATFORM_ID, afterNextRender } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

const AUTH_STORAGE_KEY = 'isLoggedIn';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  private _isLoggedIn = signal<boolean>(false);
  isLoggedIn = this._isLoggedIn.asReadonly();

  constructor() {
    // New Angular function to run code ONLY in the browser in a safe and optimized way for Hydration
    afterNextRender(() => {
      const savedState = localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
      this._isLoggedIn.set(savedState);
    });
  }

  login() {
    // here we would validate the JWT token
    this._isLoggedIn.set(true);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(AUTH_STORAGE_KEY, 'true');
    }
    this.router.navigate(['/admin']);
  }

  logout() {
    this._isLoggedIn.set(false);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    this.router.navigate(['/auth/login']);
  }
}
