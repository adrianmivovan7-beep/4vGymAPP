import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivityFormDialog } from './activity-form-dialog';

describe('ActivityFormDialog', () => {
  let component: ActivityFormDialog;
  let fixture: ComponentFixture<ActivityFormDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivityFormDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(ActivityFormDialog);
    fixture.componentRef.setInput('block', { start: '10:00', end: '11:30' });
    fixture.componentRef.setInput('activity', null);
    fixture.componentRef.setInput('types', []);
    fixture.componentRef.setInput('monitors', []);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
