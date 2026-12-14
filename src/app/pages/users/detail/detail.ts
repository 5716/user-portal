import { httpResource } from '@angular/common/http';
import { Component, inject, input, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { NzPageHeaderModule } from 'ng-zorro-antd/page-header';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { environment } from '../../../environments/development';

const TABS = ['profile', 'photos', 'posts', 'todos'];

@Component({
  selector: 'app-user-detail',
  imports: [NzTabsModule, RouterOutlet, NzPageHeaderModule],
  templateUrl: './detail.html',
})
export class Detail {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  id = input<number>();
  readonly selectedIndex = signal(Math.max(0, TABS.indexOf(this.router.url.split('/')[3])));

  private readonly userResource = httpResource<DummyUser>(
    () => ({ url: `${environment.apiUrl}/users/${this.id()}` }),
    { defaultValue: {} as DummyUser },
  );
  readonly user = this.userResource.value;

  go(tab: string) {
    this.selectedIndex.set(TABS.indexOf(tab));
    this.router.navigate([tab], { relativeTo: this.route });
  }

  onBack() {
    this.router.navigate(['/users']);
  }
}
