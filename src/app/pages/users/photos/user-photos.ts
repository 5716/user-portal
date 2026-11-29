import { httpResource } from '@angular/common/http';
import { Component, computed, input, signal } from '@angular/core';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { environment } from '../../../environments/development';

@Component({
  selector: 'app-user-photos',
  imports: [NzModalModule],
  templateUrl: './user-photos.html',
})
export class UserPhotos {
  id = input<number>();
  selected = signal<PlaceholderPhoto | null>(null);
  modalTitle = computed(() => this.selected()?.title ?? '');

  userResource = httpResource<PlaceholderUser>(
    () => ({
      url: `${environment.placeholderApiUrl}/users/${this.id()}`,
    }),
    { defaultValue: {} as PlaceholderUser },
  );

  photosResource = httpResource<PlaceholderPhoto[]>(
    () => ({
      url: `${environment.placeholderApiUrl}/photos?albumId=${this.id()}`,
    }),
    { defaultValue: [] },
  );
}
