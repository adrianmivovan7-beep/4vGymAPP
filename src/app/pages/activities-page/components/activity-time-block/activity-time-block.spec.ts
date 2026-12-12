import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivityTimeBlock } from './activity-time-block';

describe('ActivityTimeBlock', () => {
  let component: ActivityTimeBlock;
  let fixture: ComponentFixture<ActivityTimeBlock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivityTimeBlock],
    }).compileComponents();

    fixture = TestBed.createComponent(ActivityTimeBlock);
    fixture.componentRef.setInput('block', { start: '10:00', end: '11:30' });
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
