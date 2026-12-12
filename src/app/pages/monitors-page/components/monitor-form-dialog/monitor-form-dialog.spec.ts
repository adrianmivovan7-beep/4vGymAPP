import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MonitorFormDialog } from './monitor-form-dialog';

describe('MonitorFormDialog', () => {
  let component: MonitorFormDialog;
  let fixture: ComponentFixture<MonitorFormDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitorFormDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitorFormDialog);
    fixture.componentRef.setInput('editing', null);
    fixture.componentRef.setInput('draft', {
      name: '',
      email: '',
      phone: '',
      photo: null,
    });
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
