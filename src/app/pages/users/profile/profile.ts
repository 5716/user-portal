import { DatePipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSkeletonModule } from 'ng-zorro-antd/skeleton';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { map } from 'rxjs';
import { environment } from '../../../environments/development';

@Component({
  selector: 'app-user-profile',
  imports: [
    DatePipe,
    NzAvatarModule,
    NzButtonModule,
    NzDescriptionsModule,
    NzIconModule,
    NzSkeletonModule,
    NzTagModule,
  ],
  templateUrl: './profile.html',
})
export class Profile {
  private route = inject(ActivatedRoute);

  id = toSignal(this.route.parent!.paramMap.pipe(map((p) => p.get('id'))));

  userResource = httpResource<DummyUserFull>(() => ({
    url: `${environment.apiUrl}/users/${this.id()}`,
  }));
  user = this.userResource.value;
  isLoading = this.userResource.isLoading;

  showSecurity = signal(false);
  showBank = signal(false);

  mask(value: string | undefined, visible: boolean) {
    return visible ? value : '••••••••';
  }
}
