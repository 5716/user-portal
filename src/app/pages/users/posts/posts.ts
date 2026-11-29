import { httpResource } from '@angular/common/http';
import { Component, computed, input, signal } from '@angular/core';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { environment } from '../../../environments/development';

@Component({
  selector: 'app-posts',
  imports: [NzModalModule],
  templateUrl: './posts.html',
})
export class Posts {
  id = input<number>();
  selected = signal<PlaceholderPost | null>(null);
  modalTitle = computed(() => this.selected()?.title ?? '');

  userResource = httpResource<PlaceholderUser>(() => ({
    url: `${environment.placeholderApiUrl}/users/${this.id()}`,
  }));

  postsResource = httpResource<PlaceholderPost[]>(
    () => ({
      url: `${environment.placeholderApiUrl}/posts?userId=${this.id()}`,
    }),
    { defaultValue: [] },
  );
}
