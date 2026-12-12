import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivityDayNavigation } from './activity-day-navigation';

describe('ActivityDayNavigation', () => {
  let component: ActivityDayNavigation;
  let fixture: ComponentFixture<ActivityDayNavigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivityDayNavigation],
    }).compileComponents();

    fixture = TestBed.createComponent(ActivityDayNavigation);
    fixture.componentRef.setInput('date', '2026-12-12');
    fixture.componentRef.setInput('displayDate', 'sábado, 12 de diciembre de 2026');
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
