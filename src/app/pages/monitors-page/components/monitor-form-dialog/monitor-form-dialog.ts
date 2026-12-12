import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Monitor, MonitorData } from '../../../../core/models/monitor.model';

@Component({
  imports: [FormsModule],
  selector: 'app-monitor-form-dialog',
  styleUrl: './monitor-form-dialog.scss',
  templateUrl: './monitor-form-dialog.html',
})
export class MonitorFormDialog {
  readonly editing = input.required<Monitor | null>();
  readonly draft = input.required<MonitorData>();
  readonly saving = input(false);
  readonly formError = input('');
  readonly draftChange = output<MonitorData>();
  readonly save = output<void>();
  readonly close = output<void>();

  protected updateDraft(field: 'name' | 'email' | 'phone', value: string): void {
    this.draftChange.emit({ ...this.draft(), [field]: value });
  }
}
