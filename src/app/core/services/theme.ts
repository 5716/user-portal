import { Injectable, effect, signal } from '@angular/core';

const KEY = 'user_portal_theme';
const LINK_ID = 'dark-theme';

@Injectable({ providedIn: 'root' })
export class Theme {
  dark = signal(localStorage.getItem(KEY) === 'dark');

  constructor() {
    effect(() => {
      const dark = this.dark();
      document.documentElement.classList.toggle('dark', dark);
      localStorage.setItem(KEY, dark ? 'dark' : 'light');

      document.getElementById(LINK_ID)?.remove();
      if (dark) {
        const link = document.createElement('link');
        link.id = LINK_ID;
        link.rel = 'stylesheet';
        link.href = 'assets/themes/ng-zorro-antd.dark.min.css';
        document.head.append(link);
      }
    });
  }

  toggle() {
    this.dark.update((d) => !d);
  }
}
