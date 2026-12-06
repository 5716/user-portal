import { HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { environment } from '../../environments/development';
import { Auth } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (
    !req.url.startsWith(environment.apiUrl) ||
    req.url.includes('/auth/login') ||
    req.url.includes('/auth/refresh')
  ) {
    return next(req);
  }

  const withToken = (r: HttpRequest<unknown>) =>
    r.clone({ setHeaders: { Authorization: `Bearer ${auth.token()}` } });

  return next(withToken(req)).pipe(
    catchError((err) => {
      if (err.status !== 401) return throwError(() => err);

      return auth.refresh().pipe(
        switchMap(() => next(withToken(req))),
        catchError((e) => {
          auth.logout();
          router.navigate(['/login']);
          return throwError(() => e);
        }),
      );
    }),
  );
};
