import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { catchError, of, switchMap, tap } from 'rxjs';
import { environment } from '../../environments/development';

const REFRESH_KEY = 'user_portal_refresh';

@Injectable({ providedIn: 'root' })
export class Auth {
  private http = inject(HttpClient);

  token = signal<string | null>(null);
  loggedUser = signal<DummyUser | null>(null);
  loggedIn = computed(() => !!this.token());

  login(username: string, password: string) {
    return this.http
      .post<DummyUser>(`${environment.apiUrl}/auth/login`, { username, password })
      .pipe(
        tap((res) => {
          this.saveTokens(res.accessToken!, res.refreshToken!);
          this.loggedUser.set(res);
        }),
      );
  }

  refresh() {
    return this.http
      .post<{ accessToken: string; refreshToken: string }>(`${environment.apiUrl}/auth/refresh`, {
        refreshToken: localStorage.getItem(REFRESH_KEY),
      })
      .pipe(tap((res) => this.saveTokens(res.accessToken, res.refreshToken)));
  }

  restore() {
    localStorage.removeItem('user_portal_token');
    localStorage.removeItem('user_portal_user');

    if (!localStorage.getItem(REFRESH_KEY)) return of(null);

    return this.refresh().pipe(
      switchMap(() => this.http.get<DummyUser>(`${environment.apiUrl}/auth/me`)),
      tap((user) => this.loggedUser.set(user)),
      catchError(() => {
        this.logout();
        return of(null);
      }),
    );
  }

  logout() {
    localStorage.removeItem(REFRESH_KEY);
    this.token.set(null);
    this.loggedUser.set(null);
  }

  private saveTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem(REFRESH_KEY, refreshToken);
    this.token.set(accessToken);
  }
}
