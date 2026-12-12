import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Activity, ActivityBlock, ActivityType } from '../../../../core/models/activity.model';
import { Monitor } from '../../../../core/models/monitor.model';

@Component({
  imports: [FormsModule],
  selector: 'app-activity-form-dialog',
  styleUrl: './activity-form-dialog.scss',
  templateUrl: './activity-form-dialog.html',
})
export class ActivityFormDialog {
  readonly block = input.required<ActivityBlock>();
  readonly activity = input.required<Activity | null>();
  readonly types = input.required<ActivityType[]>();
  readonly monitors = input.required<Monitor[]>();
  readonly typeId = input<number | null>(null);
  readonly monitorIds = input<number[]>([]);
  readonly requiredMonitors = input(0);
  readonly saving = input(false);
  readonly formError = input('');
  readonly typeSelected = output<string>();
  readonly monitorsSelected = output<number[]>();
  readonly save = output<void>();
  readonly close = output<void>();

  protected selectedMonitorValues(): string[] {
    return this.monitorIds().map((id) => String(id));
  }

  protected selectMonitors(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.monitorsSelected.emit(Array.from(select.selectedOptions, (option) => Number(option.value)));
  }
}
