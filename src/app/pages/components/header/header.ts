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
  host: { class: 'flex items-center bg-[#0F4999] p-2' },
  template: `
    <div class="mr-auto flex items-center gap-2 text-white">
      <nz-avatar [nzSrc]="user()?.image" nzIcon="user" />
      <!-- <div class="flex flex-col leading-tight">
        <span>{{ user()?.firstName }} {{ user()?.lastName }}</span>
        @if (url() === '/users') {
          <span class="text-xs text-gray-400">{{ user()?.email }}</span>
        }
      </div> -->
      THE PORTAL
    </div>

    <app-menu></app-menu>

    <div class="flex items-center gap-2">
      <button nz-button nzGhost (click)="theme.toggle()">
        <nz-icon nzType="bulb" [nzTheme]="theme.dark() ? 'fill' : 'outline'" />
      </button>
      <!-- hide on small screens, show on medium and larger screens -->
      <button nz-button nzDanger nzGhost (click)="logout()" class="!hidden md:!block">
        {{ user() ? user()?.firstName + ' ' + user()?.lastName : '' }}
        <nz-icon nzType="logout" nzTheme="outline" />
      </button>
      <!-- hide on medium and larger screens, show on small screens -->
      <button nz-button nzDanger nzGhost (click)="logout()" class="!block md:!hidden">
        <nz-icon nzType="logout" nzTheme="outline" />
      </button>
    </div>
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
