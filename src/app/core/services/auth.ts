import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { tap } from 'rxjs';
import { environment } from '../../environments/development';

@Injectable({ providedIn: 'root' })
export class Auth {
  private http = inject(HttpClient);

  token = signal(localStorage.getItem('user_portal_token'));
  loggedUser = signal<DummyUser | null>(
    JSON.parse(localStorage.getItem('user_portal_user') ?? 'null'),
  );
  loggedIn = computed(() => !!this.token());

  login(username: string, password: string) {
    return this.http
      .post<DummyUser>(`${environment.apiUrl}/auth/login`, { username, password })
      .pipe(
        tap((res) => {
          this.saveTokens(res.accessToken!, res.refreshToken!);
          localStorage.setItem('user_portal_user', JSON.stringify(res));
          this.loggedUser.set(res);
        }),
      );
  }

  refresh() {
    return this.http
      .post<{ accessToken: string; refreshToken: string }>(`${environment.apiUrl}/auth/refresh`, {
        refreshToken: localStorage.getItem('user_portal_refresh'),
      })
      .pipe(tap((res) => this.saveTokens(res.accessToken, res.refreshToken)));
  }

  logout() {
    localStorage.removeItem('user_portal_token');
    localStorage.removeItem('user_portal_refresh');
    localStorage.removeItem('user_portal_user');
    this.token.set(null);
    this.loggedUser.set(null);
  }

  private saveTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem('user_portal_token', accessToken);
    localStorage.setItem('user_portal_refresh', refreshToken);
    this.token.set(accessToken);
  }
}
