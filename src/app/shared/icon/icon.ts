import { Component, input } from '@angular/core';

export type IconName =
  | 'dumbbell' | 'calendar' | 'user' | 'user-plus' | 'plus' | 'trash' | 'pencil'
  | 'search' | 'left' | 'right' | 'bike' | 'barbell' | 'mat' | 'kettlebell';

@Component({
  selector: 'app-icon',
  styleUrl: './icon.scss',
  templateUrl: './icon.html',
})
export class Icon {
  readonly name = input.required<IconName>();
}