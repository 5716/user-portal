import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { filter, map } from 'rxjs';
import { Auth } from '../../../core/services/auth';
import { Theme } from '../../../core/services/theme';
import { Menu } from '../menu/menu';

@Component({
  selector: 'app-header',
  imports: [NzIconModule, NzButtonModule, NzAvatarModule, Menu],
  host: { class: 'flex items-center gap-4 bg-[#001529] p-2' },
  template: `
    <div class="mr-auto flex items-center gap-2 text-white">
      <nz-avatar [nzSrc]="user()?.image" nzIcon="user" />
      <div class="flex flex-col leading-tight">
        <span>{{ user()?.firstName }} {{ user()?.lastName }}</span>
        @if (url() === '/users') {
          <span class="text-xs text-gray-400">{{ user()?.email }}</span>
        }
      </div>
    </div>

    <app-menu></app-menu>

    <button nz-button nzGhost (click)="theme.toggle()">
      <nz-icon nzType="bulb" [nzTheme]="theme.dark() ? 'fill' : 'outline'" />
    </button>

    <button nz-button nzDanger nzGhost (click)="logout()">
      {{ user() ? user()?.firstName + ' ' + user()?.lastName : '' }}
      <nz-icon nzType="logout" nzTheme="outline" />
    </button>
  `,
})
export class Header {
  private auth = inject(Auth);
  private router = inject(Router);

  theme = inject(Theme);
  user = this.auth.loggedUser;

  url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url.split('?')[0]),
    ),
    { initialValue: this.router.url },
  );

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
