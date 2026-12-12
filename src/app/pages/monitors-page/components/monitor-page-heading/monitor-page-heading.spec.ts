import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MonitorPageHeading } from './monitor-page-heading';

describe('MonitorPageHeading', () => {
  let component: MonitorPageHeading;
  let fixture: ComponentFixture<MonitorPageHeading>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitorPageHeading],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitorPageHeading);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
