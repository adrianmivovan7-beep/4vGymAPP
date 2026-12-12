import { Component, output } from '@angular/core';
import { Icon } from '../../../../shared/icon/icon';

@Component({
  imports: [Icon],
  selector: 'app-monitor-page-heading',
  styleUrl: './monitor-page-heading.scss',
  templateUrl: './monitor-page-heading.html',
})
export class MonitorPageHeading {
  readonly add = output<void>();
}
