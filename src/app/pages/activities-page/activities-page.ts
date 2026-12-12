import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivityTypeService } from '../../core/services/activity-type.service';
import { ActivityService } from '../../core/services/activity.service';
import { MonitorService } from '../../core/services/monitor.service';
import { ACTIVITY_BLOCKS, Activity, ActivityBlock, ActivityData } from '../../core/models/activity.model';
import { ActivityDayNavigation } from './components/activity-day-navigation/activity-day-navigation';
import { ActivityFormDialog } from './components/activity-form-dialog/activity-form-dialog';
import { ActivityTimeBlock } from './components/activity-time-block/activity-time-block';

@Component({
  imports: [ActivityDayNavigation, ActivityFormDialog, ActivityTimeBlock],
  selector: 'app-activities-page',
  styleUrl: './activities-page.scss',
  templateUrl: './activities-page.html',
})
export class ActivitiesPage implements OnInit {
  private readonly activityService = inject(ActivityService);
  private readonly typeService = inject(ActivityTypeService);
  private readonly monitorService = inject(MonitorService);

  protected readonly blocks = ACTIVITY_BLOCKS;
  protected readonly activities = this.activityService.activities;
  protected readonly types = this.typeService.types;
  protected readonly monitors = this.monitorService.monitors;
  protected readonly date = signal(this.today());
  protected readonly loading = signal(true);
  protected readonly error = signal('');
  protected readonly saving = signal(false);
  protected readonly openActivity = signal<Activity | null | undefined>(undefined);
  protected readonly selectedBlock = signal<ActivityBlock | null>(null);
  protected readonly typeId = signal<number | null>(null);
  protected readonly monitorIds = signal<number[]>([]);
  protected readonly formError = signal('');

  ngOnInit(): void {
    this.loadSchedule();
    this.typeService.load().subscribe({ error: (error: unknown) => this.showError(error) });
    this.monitorService.load().subscribe({ error: (error: unknown) => this.showError(error) });
  }

  protected activityAt(start: string): Activity | undefined {
    return this.activities().find((activity) => activity.date_start.slice(11, 16) === start);
  }

  protected requiredMonitors(): number {
    return this.types().find((item) => item.id === this.typeId())?.['number-monitors'] ?? 0;
  }

  protected displayDate(): string {
    return new Intl.DateTimeFormat('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(`${this.date()}T12:00:00`));
  }

  protected moveDay(amount: number): void {
    const next = new Date(`${this.date()}T12:00:00`);
    next.setDate(next.getDate() + amount);
    this.date.set(this.localDate(next));
    this.loadSchedule();
  }

  protected changeDate(date: string): void {
    this.date.set(date);
    this.loadSchedule();
  }

  protected openForm(block: ActivityBlock, activity: Activity | null): void {
    this.selectedBlock.set(block);
    this.openActivity.set(activity);
    this.typeId.set(activity?.activity_type.id ?? null);
    this.monitorIds.set(activity?.monitors.map((monitor) => monitor.id) ?? []);
    this.formError.set('');
  }

  protected closeForm(): void {
    this.openActivity.set(undefined);
  }

  protected selectType(value: string): void {
    const id = value ? Number(value) : null;
    this.typeId.set(id);
    const count = this.types().find((type) => type.id === id)?.['number-monitors'] ?? 0;
    this.monitorIds.update((ids) => ids.slice(0, count));
  }

  protected saveActivity(): void {
    const block = this.selectedBlock();
    const typeId = this.typeId();
    const type = this.types().find((item) => item.id === typeId);
    const monitorIds = this.monitorIds();
    if (!block || !type || monitorIds.length !== type['number-monitors']) {
      this.formError.set('Selecciona el tipo de actividad y el número de monitores requerido.');
      return;
    }

    const data: ActivityData = {
      activity_type_id: type.id,
      monitors_id: monitorIds,
      date_start: `${this.date()}T${block.start}:00`,
      date_end: `${this.date()}T${block.end}:00`,
    };
    const current = this.openActivity();
    this.saving.set(true);
    this.formError.set('');
    const request = current
      ? this.activityService.update(current.id, data)
      : this.activityService.create(data);
    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.closeForm();
        this.loadSchedule();
      },
      error: (error: unknown) => {
        this.saving.set(false);
        this.formError.set(this.errorText(error));
      },
    });
  }

  protected removeActivity(activity: Activity): void {
    if (!window.confirm(`¿Eliminar la actividad de ${activity.activity_type.name}?`)) {
      return;
    }
    this.activityService.delete(activity.id).subscribe({
      next: () => this.loadSchedule(),
      error: (error: unknown) => this.error.set(this.errorText(error)),
    });
  }

  protected loadSchedule(): void {
    this.loading.set(true);
    this.error.set('');
    this.activityService.load(this.date()).subscribe({
      next: () => this.loading.set(false),
      error: (error: unknown) => {
        this.loading.set(false);
        this.error.set(this.errorText(error));
      },
    });
  }

  private showError(error: unknown): void {
    this.error.set(this.errorText(error));
  }

  private errorText(error: unknown): string {
    const detail = (error as { error?: { error?: string; message?: string } })?.error;
    return detail?.error ?? detail?.message ?? 'No se pudo completar la operación. Comprueba que la MockAPI está activa.';
  }

  private today(): string {
    return this.localDate(new Date());
  }

  private localDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
