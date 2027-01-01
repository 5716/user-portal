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
  host: { class: 'flex flex-wrap items-center gap-x-2 gap-y-1 bg-[#0F4999] p-2' },
  template: `
    <div class="flex items-center gap-2 text-white">
      <nz-avatar [nzSrc]="user()?.image" nzIcon="user" />
      <span
        class="hidden min-[520px]:inline text-xl font-extrabold tracking-tight text-white drop-shadow-md sm:text-2xl"
      >
        Digital<span
          class="ml-1 bg-linear-to-r from-cyan-300 to-blue-200 bg-clip-text text-transparent"
          >Portal</span
        >
      </span>
    </div>

    <app-menu class="ml-auto mr-2 sm:mr-3"></app-menu>

    <div class="flex items-center gap-2 sm:gap-3">
      <button nz-button nzGhost (click)="theme.toggle()">
        <nz-icon nzType="bulb" [nzTheme]="theme.dark() ? 'fill' : 'outline'" />
      </button>
      <button nz-button nzDanger nzGhost (click)="logout()">
        <span class="!hidden md:!inline">
          {{ user() ? user()?.firstName + ' ' + user()?.lastName : '' }}
        </span>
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
