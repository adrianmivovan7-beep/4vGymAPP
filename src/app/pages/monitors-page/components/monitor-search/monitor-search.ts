import { Component, input, output } from '@angular/core';
import { Icon } from '../../../../shared/icon/icon';

@Component({
  imports: [Icon],
  selector: 'app-monitor-search',
  styleUrl: './monitor-search.scss',
  templateUrl: './monitor-search.html',
})
export class MonitorSearch {
  readonly query = input.required<string>();
  readonly queryChange = output<string>();

  protected updateQuery(event: Event): void {
    this.queryChange.emit((event.target as HTMLInputElement).value);
  }
}
