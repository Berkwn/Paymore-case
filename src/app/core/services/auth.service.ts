import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'paymore_token';

  login(username: string, pass: string): boolean {
    
    if (username === 'admin' && pass === '123456') {
      localStorage.setItem(this.TOKEN_KEY, 'dummy-jwt-token-123');
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }
}