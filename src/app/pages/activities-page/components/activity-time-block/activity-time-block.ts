import { Component, input, output } from '@angular/core';
import { Activity, ActivityBlock } from '../../../../core/models/activity.model';
import { Icon } from '../../../../shared/icon/icon';
import { ActivityCard } from '../activity-card/activity-card';

@Component({
  imports: [ActivityCard, Icon],
  selector: 'app-activity-time-block',
  styleUrl: './activity-time-block.scss',
  templateUrl: './activity-time-block.html',
})
export class ActivityTimeBlock {
  readonly block = input.required<ActivityBlock>();
  readonly activity = input<Activity>();
  readonly add = output<void>();
  readonly edit = output<Activity>();
  readonly remove = output<Activity>();
}
