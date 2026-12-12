import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Activity, ActivityData } from '../models/activity.model';

@Injectable({ providedIn: 'root' })
export class ActivityService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/activities';
  private readonly list = signal<Activity[]>([]);

  readonly activities = this.list.asReadonly();

  load(date: string): Observable<Activity[]> {
    return this.http
      .get<Activity[]>(this.apiUrl, { params: { date } })
      .pipe(tap((activities) => this.list.set(activities)));
  }

  create(data: ActivityData): Observable<Activity> {
    return this.http.post<Activity>(this.apiUrl, data);
  }

  update(id: number, data: ActivityData): Observable<Activity> {
    return this.http.put<Activity>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
