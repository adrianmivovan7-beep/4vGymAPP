import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ActivityType } from '../models/activity.model';

@Injectable({ providedIn: 'root' })
export class ActivityTypeService {
  private readonly http = inject(HttpClient);
  private readonly list = signal<ActivityType[]>([]);

  readonly types = this.list.asReadonly();

  load(): Observable<ActivityType[]> {
    return this.http
      .get<ActivityType[]>('http://localhost:3000/api/activity-types')
      .pipe(tap((types) => this.list.set(types)));
  }
}
