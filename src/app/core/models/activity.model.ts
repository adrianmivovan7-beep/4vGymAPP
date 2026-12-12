import { Monitor } from './monitor.model';

export interface ActivityType {
  id: number;
  name: string;
  'number-monitors': number;
}

export interface Activity {
  id: number;
  activity_type: ActivityType;
  monitors: Monitor[];
  date_start: string;
  date_end: string;
}

export interface ActivityData {
  activity_type_id: number;
  monitors_id: number[];
  date_start: string;
  date_end: string;
}

export interface ActivityBlock {
  start: string;
  end: string;
}

export const ACTIVITY_BLOCKS: ActivityBlock[] = [
  { start: '10:00', end: '11:30' },
  { start: '13:30', end: '15:00' },
  { start: '17:30', end: '19:00' },
];
