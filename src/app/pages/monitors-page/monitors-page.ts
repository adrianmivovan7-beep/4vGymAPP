import { Component, OnInit, inject, signal } from '@angular/core';
import { Monitor, MonitorData } from '../../core/models/monitor.model';
import { MonitorService } from '../../core/services/monitor.service';
import { MonitorCard } from './components/monitor-card/monitor-card';
import { MonitorFormDialog } from './components/monitor-form-dialog/monitor-form-dialog';
import { MonitorPageHeading } from './components/monitor-page-heading/monitor-page-heading';
import { MonitorSearch } from './components/monitor-search/monitor-search';

@Component({
  imports: [MonitorCard, MonitorFormDialog, MonitorPageHeading, MonitorSearch],
  selector: 'app-monitors-page',
  styleUrl: './monitors-page.scss',
  templateUrl: './monitors-page.html',
})
export class MonitorsPage implements OnInit {
  private readonly monitorService = inject(MonitorService);

  protected readonly monitors = this.monitorService.monitors;
  protected readonly search = signal('');
  protected readonly loading = signal(true);
  protected readonly error = signal('');
  protected readonly formOpen = signal(false);
  protected readonly saving = signal(false);
  protected readonly formError = signal('');
  protected readonly editing = signal<Monitor | null>(null);
  protected draft: MonitorData = this.emptyDraft();

  ngOnInit(): void {
    this.loadMonitors();
  }

  protected filteredMonitors(): Monitor[] {
    const query = this.search().trim().toLocaleLowerCase('es');
    return this.monitors().filter((monitor) => monitor.name.toLocaleLowerCase('es').includes(query));
  }

  protected openForm(monitor: Monitor | null): void {
    this.editing.set(monitor);
    this.draft = monitor
      ? { name: monitor.name, email: monitor.email, phone: monitor.phone, photo: monitor.photo ?? null }
      : this.emptyDraft();
    this.formError.set('');
    this.formOpen.set(true);
  }

  protected closeForm(): void {
    this.formOpen.set(false);
    this.editing.set(null);
  }

  protected saveMonitor(): void {
    const draft = this.draft;
    const data: MonitorData = {
      name: draft.name.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      photo: draft.photo ?? null,
    };
    if (!data.name || !data.email || !data.phone) {
      this.formError.set('Completa el nombre, el correo y el teléfono.');
      return;
    }

    this.saving.set(true);
    this.formError.set('');
    const current = this.editing();
    const request = current
      ? this.monitorService.update(current.id, data)
      : this.monitorService.create(data);
    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.closeForm();
      },
      error: (error: unknown) => {
        this.saving.set(false);
        this.formError.set(this.errorText(error));
      },
    });
  }

  protected removeMonitor(monitor: Monitor): void {
    if (!window.confirm(`¿Eliminar a ${monitor.name}?`)) {
      return;
    }
    this.monitorService.delete(monitor.id).subscribe({
      error: (error: unknown) => this.error.set(this.errorText(error)),
    });
  }

  private loadMonitors(): void {
    this.loading.set(true);
    this.error.set('');
    this.monitorService.load().subscribe({
      next: () => this.loading.set(false),
      error: (error: unknown) => {
        this.loading.set(false);
        this.error.set(this.errorText(error));
      },
    });
  }

  private errorText(error: unknown): string {
    const detail = (error as { error?: { error?: string; message?: string } })?.error;
    return detail?.error ?? detail?.message ?? 'No se pudo completar la operación. Comprueba que la MockAPI está activa.';
  }

  private emptyDraft(): MonitorData {
    return { name: '', email: '', phone: '', photo: null };
  }
}
