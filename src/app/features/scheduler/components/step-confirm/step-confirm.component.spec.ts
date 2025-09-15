import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DatePipe } from '@angular/common';
import { StepConfirmComponent } from './step-confirm.component';
import { SchedulerState, SessionPage } from '../../../../shared/models/session.types';
import { AmPmTimePipe } from '../../../../shared/pipes/ampmTime.pipe';

describe('StepConfirmComponent', () => {
  let component: StepConfirmComponent;
  let fixture: ComponentFixture<StepConfirmComponent>;

  const mockSession: SessionPage = {
    date: '2024-01-15',
    time: '10:00',
    duration: 60,
    host: {
      photo: 'host-photo.jpg',
      firstName: 'John',
      lastName: 'Doe',
      profession: 'Consultant'
    },
    user: {
      email: 'user@example.com',
      firstName: 'Jane',
      lastName: 'Smith',
      timeZone: 'America/Los_Angeles'
    },
    service: {
      title: 'Consultation Session'
    }
  };

  const mockState: SchedulerState = {
    step: 3,
    selectedDate: '2024-01-15',
    selectedTime: {
      start: '10:00',
      end: '11:00'
    }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepConfirmComponent, DatePipe, AmPmTimePipe]
    }).compileComponents();

    fixture = TestBed.createComponent(StepConfirmComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display user information correctly', () => {
    component.session = mockSession;
    component.state = mockState;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Jane Smith');
    expect(compiled.textContent).toContain('user@example.com');
  });

  it('should emit confirm event when confirm button is clicked', () => {
    spyOn(component.confirm, 'emit');
    component.session = mockSession;
    component.state = mockState;
    fixture.detectChanges();

    const confirmButton = fixture.nativeElement.querySelector('button:last-child');
    confirmButton.click();

    expect(component.confirm.emit).toHaveBeenCalled();
  });

  it('should emit back event when back button is clicked', () => {
    spyOn(component.back, 'emit');
    component.session = mockSession;
    component.state = mockState;
    fixture.detectChanges();

    const backButton = fixture.nativeElement.querySelector('button:first-child');
    backButton.click();

    expect(component.back.emit).toHaveBeenCalled();
  });

  it('should display confirmation message', () => {
    component.session = mockSession;
    component.state = mockState;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('We will send you a confirmation email');
  });

  it('should display selected date and time correctly', () => {
    component.session = mockSession;
    component.state = mockState;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Monday, 15 January 2024');
    expect(compiled.textContent).toContain('10:00 AM - 11:00 AM');
  });

  it('should display user information correctly', () => {
    component.session = mockSession;
    component.state = mockState;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Jane Smith');
    expect(compiled.textContent).toContain('user@example.com');
  });

  it('should display "Confirm booking" title', () => {
    component.session = mockSession;
    component.state = mockState;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Confirm booking');
  });

  it('should have proper button text', () => {
    component.session = mockSession;
    component.state = mockState;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const buttons = compiled.querySelectorAll('button');
    expect(buttons[0].textContent.trim()).toBe('Back');
    expect(buttons[1].textContent.trim()).toBe('Confirm');
  });

  it('should handle null session gracefully', () => {
    component.session = null;
    component.state = mockState;

    expect(() => fixture.detectChanges()).not.toThrow();
  });

  it('should handle undefined session gracefully', () => {
    component.session = undefined as any;
    component.state = mockState;

    expect(() => fixture.detectChanges()).not.toThrow();
  });

  it('should have getCurrentTimezone function available', () => {
    expect(component.getCurrentTimezone).toBeDefined();
    expect(typeof component.getCurrentTimezone).toBe('function');
  });
});
