import { Component, input, output } from '@angular/core';
import { IconButton } from '../../../../shared/icon-button/icon-button';

@Component({
  imports: [IconButton],
  selector: 'app-activity-day-navigation',
  styleUrl: './activity-day-navigation.scss',
  templateUrl: './activity-day-navigation.html',
})
export class ActivityDayNavigation {
  readonly date = input.required<string>();
  readonly displayDate = input.required<string>();
  readonly dateChange = output<string>();
  readonly previous = output<void>();
  readonly next = output<void>();

  protected changeDate(event: Event): void {
    this.dateChange.emit((event.target as HTMLInputElement).value);
  }
}
