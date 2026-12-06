import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import en from '@angular/common/locales/en';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withComponentInputBinding, withViewTransitions } from '@angular/router';
import { provideNzDateFnsAdapter } from 'ng-zorro-antd/core/time';
import { en_US, provideNzI18n } from 'ng-zorro-antd/i18n';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth-interceptor';
import { errorHandlingInterceptor } from './core/interceptors/error-handler';
import { loadingInterceptor } from './core/interceptors/loading-spinner';
import { Auth } from './core/services/auth';

registerLocaleData(en);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withViewTransitions()),
    provideNzI18n(en_US),
    provideNzDateFnsAdapter(),
    provideHttpClient(
      withInterceptors([loadingInterceptor, authInterceptor, errorHandlingInterceptor]),
    ),
    provideAppInitializer(() => inject(Auth).restore()),
  ],
};
