import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, linkedSignal, Service, signal } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/development';

const API = `${environment.apiUrl}/users`;

const LOCAL_ID_START = 1000;

@Service({ autoProvided: false })
export class UsersService {
  private http = inject(HttpClient);

  readonly pageSize = 10;
  readonly page = signal(1);
  readonly search = signal('');

  private readonly usersResource = httpResource<DummyUsersResponse>(() => {
    const skip = (this.page() - 1) * this.pageSize;
    const q = this.search().trim();
    const start = q ? `${API}/search?q=${encodeURIComponent(q)}&` : `${API}?`;
    return `${start}limit=${this.pageSize}&skip=${skip}`;
  });

  readonly isLoading = this.usersResource.isLoading;
  readonly total = computed(() => this.usersResource.value()?.total ?? 0);
  readonly users = linkedSignal<DummyUser[]>(() => this.usersResource.value()?.users ?? []);

  reload() {
    this.usersResource.reload();
  }

  add(value: Partial<DummyUser>): Observable<unknown> {
    return this.http.post<DummyUser>(`${API}/add`, value).pipe(
      tap((user) => {
        const id = Math.max(LOCAL_ID_START - 1, ...this.users().map((u) => u.id)) + 1;
        this.users.update((list) => [...list, { ...user, id }]);
      }),
    );
  }

  edit(current: DummyUser, value: Partial<DummyUser>): Observable<unknown> {
    const updated: DummyUser = { ...current, ...value, phone: value.phone || current.phone };
    const request =
      current.id < LOCAL_ID_START ? this.http.put(`${API}/${current.id}`, updated) : of(updated);

    return request.pipe(
      tap(() => this.users.update((list) => list.map((u) => (u.id === updated.id ? updated : u)))),
    );
  }

  remove(user: DummyUser): Observable<unknown> {
    const request: Observable<unknown> =
      user.id < LOCAL_ID_START ? this.http.delete(`${API}/${user.id}`) : of(null);

    return request.pipe(
      tap(() => this.users.update((list) => list.filter((u) => u.id !== user.id))),
    );
  }
}
