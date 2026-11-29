import { httpResource } from '@angular/common/http';
import { Component, input } from '@angular/core';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { environment } from '../../../environments/development';

@Component({
  selector: 'app-todos',
  imports: [NzTableModule, NzTagModule],
  templateUrl: './todos.html',
})
export class Todos {
  id = input<number>();

  todosResource = httpResource<PlaceholderTodo[]>(
    () => ({
      url: `${environment.placeholderApiUrl}/todos?userId=${this.id()}`,
    }),
    { defaultValue: [] },
  );

  toggle(id: number) {
    this.todosResource.value.update((list) =>
      list.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }
}
