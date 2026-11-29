import { HttpClient, httpResource } from '@angular/common/http';
import { inject, linkedSignal, Service } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/development';

const API = `${environment.apiUrl}/users`;

@Service({ autoProvided: false })
export class UsersService {
  private http = inject(HttpClient);

  private readonly usersResource = httpResource<DummyUsersResponse>(() => `${API}?limit=10`);

  readonly isLoading = this.usersResource.isLoading;
  readonly users = linkedSignal<DummyUser[]>(() => this.usersResource.value()?.users ?? []);

  reload() {
    this.usersResource.reload();
  }

  add(value: Partial<DummyUser>): Observable<unknown> {
    return this.http.post<DummyUser>(`${API}/add`, value).pipe(
      tap((user) => {
        const id = Math.max(0, ...this.users().map((u) => u.id)) + 1;
        this.users.update((list) => [...list, { ...user, id }]);
      }),
    );
  }

  edit(current: DummyUser, value: Partial<DummyUser>): Observable<unknown> {
    const updated: DummyUser = { ...current, ...value, phone: value.phone || current.phone };
    const request = current.id <= 10 ? this.http.put(`${API}/${current.id}`, updated) : of(updated);

    return request.pipe(
      tap(() => this.users.update((list) => list.map((u) => (u.id === updated.id ? updated : u)))),
    );
  }
}
