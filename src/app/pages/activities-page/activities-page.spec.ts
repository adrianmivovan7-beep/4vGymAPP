import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ActivityTypeService } from '../../core/services/activity-type.service';
import { ActivityService } from '../../core/services/activity.service';
import { MonitorService } from '../../core/services/monitor.service';
import { ActivitiesPage } from './activities-page';

describe('ActivitiesPage', () => {
  let component: ActivitiesPage;
  let fixture: ComponentFixture<ActivitiesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivitiesPage],
      providers: [
        {
          provide: ActivityService,
          useValue: { activities: signal([]), load: () => of([]) },
        },
        {
          provide: ActivityTypeService,
          useValue: { types: signal([]), load: () => of([]) },
        },
        {
          provide: MonitorService,
          useValue: { monitors: signal([]), load: () => of([]) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ActivitiesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
