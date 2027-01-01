import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { LoadingSpinner } from './core/interceptors/loading-spinner';
import { Auth } from './core/services/auth';
import { Theme } from './core/services/theme';
import { Header } from './pages/components/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, NzSpinModule, NzIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('user-portal');
  protected auth = inject(Auth);
  protected loadingSpinner = inject(LoadingSpinner);
  private theme = inject(Theme);

  // Snow
  protected readonly snowOn = [11, 0].includes(new Date().getMonth());
  protected readonly flakes = Array.from({ length: 24 }, () => ({
    left: Math.random() * 100,
    size: 4 + Math.random() * 5,
    duration: 8 + Math.random() * 10,
    delay: -Math.random() * 15,
    drift: (Math.random() - 0.5) * 80,
  }));
}
