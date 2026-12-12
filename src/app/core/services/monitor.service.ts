import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Monitor, MonitorData } from '../models/monitor.model';

@Injectable({ providedIn: 'root' })
export class MonitorService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/monitors';
  private readonly list = signal<Monitor[]>([]);

  readonly monitors = this.list.asReadonly();

  load(): Observable<Monitor[]> {
    return this.http.get<Monitor[]>(this.apiUrl).pipe(tap((items) => this.list.set(items)));
  }

  create(data: MonitorData): Observable<Monitor> {
    return this.http.post<Monitor>(this.apiUrl, data).pipe(
      tap((monitor) => this.list.update((items) => [...items, monitor])),
    );
  }

  update(id: number, data: MonitorData): Observable<Monitor> {
    return this.http.put<Monitor>(`${this.apiUrl}/${id}`, data).pipe(
      tap((updated) => this.list.update((items) => items.map((item) => item.id === id ? updated : item))),
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.list.update((items) => items.filter((item) => item.id !== id))),
    );
  }
}
