import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Activity } from '../../../../core/models/activity.model';
import { ActivityCard } from './activity-card';

describe('ActivityCard', () => {
  let component: ActivityCard;
  let fixture: ComponentFixture<ActivityCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivityCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ActivityCard);
    fixture.componentRef.setInput('activity', {
      id: 1,
      activity_type: { id: 1, name: 'Yoga', 'number-monitors': 1 },
      monitors: [],
      date_start: '2026-12-12T10:00:00',
      date_end: '2026-12-12T11:00:00',
    } satisfies Activity);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
