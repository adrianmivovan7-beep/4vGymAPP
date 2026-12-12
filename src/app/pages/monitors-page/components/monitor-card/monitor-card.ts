import { Component, input, output } from '@angular/core';
import { Monitor } from '../../../../core/models/monitor.model';
import { IconButton } from '../../../../shared/icon-button/icon-button';

@Component({
  imports: [IconButton],
  selector: 'app-monitor-card',
  styleUrl: './monitor-card.scss',
  templateUrl: './monitor-card.html',
})
export class MonitorCard {
  readonly monitor = input.required<Monitor>();
  readonly edit = output<Monitor>();
  readonly remove = output<Monitor>();
}
