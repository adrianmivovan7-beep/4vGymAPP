import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Monitor } from '../../../../core/models/monitor.model';
import { MonitorCard } from './monitor-card';

describe('MonitorCard', () => {
  let component: MonitorCard;
  let fixture: ComponentFixture<MonitorCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitorCard],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitorCard);
    fixture.componentRef.setInput('monitor', {
      id: 1,
      name: 'Ana García',
      email: 'ana@example.com',
      phone: '600000000',
      photo: null,
    } satisfies Monitor);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
