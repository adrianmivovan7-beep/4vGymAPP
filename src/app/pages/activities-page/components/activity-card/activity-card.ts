import { Component, input, output } from '@angular/core';
import { Activity } from '../../../../core/models/activity.model';
import { Icon } from '../../../../shared/icon/icon';
import { IconButton } from '../../../../shared/icon-button/icon-button';

@Component({
  imports: [Icon, IconButton],
  selector: 'app-activity-card',
  styleUrl: './activity-card.scss',
  templateUrl: './activity-card.html',
})
export class ActivityCard {
  readonly activity = input.required<Activity>();
  readonly edit = output<Activity>();
  readonly remove = output<Activity>();

  protected monitorNames(): string {
    return this.activity().monitors.map((monitor) => monitor.name).join(', ') || 'Sin monitor asignado';
  }
}
