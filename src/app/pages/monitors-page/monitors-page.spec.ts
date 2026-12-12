import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MonitorService } from '../../core/services/monitor.service';
import { MonitorsPage } from './monitors-page';

describe('MonitorsPage', () => {
  let component: MonitorsPage;
  let fixture: ComponentFixture<MonitorsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitorsPage],
      providers: [
        {
          provide: MonitorService,
          useValue: { monitors: signal([]), load: () => of([]) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitorsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
