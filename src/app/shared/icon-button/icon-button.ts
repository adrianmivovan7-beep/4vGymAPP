import { Component, input, output } from '@angular/core';
import { Icon, IconName } from '../icon/icon';

@Component({
  imports: [Icon],
  selector: 'app-icon-button',
  styleUrl: './icon-button.scss',
  templateUrl: './icon-button.html',
})
export class IconButton {
  readonly icon = input.required<IconName>();
  readonly label = input.required<string>();
  readonly danger = input(false);
  readonly activated = output<void>();
}
