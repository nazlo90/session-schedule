import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { StepDateComponent } from './step-date.component';
import { DateAvailability, SessionPage } from '../../../../shared/models/session.types';
import * as timezoneUtils from '../../../../shared/utils/current-timezone';
import { CalendarComponent } from '../../../../shared/components/calendar/calendar.component';

@Component({
  selector: 'app-calendar',
  template: '<div>Mock Calendar</div>',
  standalone: true
})
class MockCalendarComponent {
  @Input() availableDates: DateAvailability[] = [];
  @Input() selectedDate: string | undefined;
  @Output() dateSelected = new EventEmitter<string>();
}

describe('StepDateComponent', () => {
  let component: StepDateComponent;
  let fixture: ComponentFixture<StepDateComponent>;
  let mockSession: SessionPage;
  let mockAvailableDates: DateAvailability[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepDateComponent]
    })
    .overrideComponent(StepDateComponent, {
      remove: { imports: [CalendarComponent] },
      add: { imports: [MockCalendarComponent] }
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepDateComponent);
    component = fixture.componentInstance;

    mockSession = {
      date: '2024-01-15',
      time: '10:00',
      duration: 60,
      host: {
        photo: 'photo.jpg',
        firstName: 'John',
        lastName: 'Doe',
        profession: 'Developer'
      },
      user: {
        email: 'user@example.com',
        firstName: 'Jane',
        lastName: 'Smith',
        timeZone: 'America/New_York'
      },
      service: {
        title: 'Consultation'
      }
    };

    mockAvailableDates = [
      {
        date: '2024-01-15',
        times: [
          { start: '09:00', end: '10:00' },
          { start: '14:00', end: '15:00' }
        ]
      }
    ];
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the title and description', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h3')?.textContent?.trim()).toBe('Select date:');
    expect(compiled.querySelector('p')?.textContent?.trim()).toBe('Select a date to see the available time slots on that day');
  });

  it('should pass availableDates to calendar component', () => {
    component.availableDates = mockAvailableDates;
    fixture.detectChanges();

    const calendarComponent = fixture.debugElement.query(
      sel => sel.componentInstance instanceof MockCalendarComponent
    ).componentInstance;

    expect(calendarComponent.availableDates).toEqual(mockAvailableDates);
  });

  it('should pass selectedDate to calendar component', () => {
    component.selectedDate = '2024-01-15';
    fixture.detectChanges();

    const calendarComponent = fixture.debugElement.query(
      sel => sel.componentInstance instanceof MockCalendarComponent
    ).componentInstance;

    expect(calendarComponent.selectedDate).toBe('2024-01-15');
  });

  it('should emit dateSelected event when calendar emits dateSelected', () => {
    spyOn(component.dateSelected, 'emit');
    fixture.detectChanges();

    const calendarComponent = fixture.debugElement.query(
      sel => sel.componentInstance instanceof MockCalendarComponent
    ).componentInstance;

    calendarComponent.dateSelected.emit('2024-01-16');

    expect(component.dateSelected.emit).toHaveBeenCalledWith('2024-01-16');
  });

  it('should not display timezone when session is null', () => {
    component.session = null;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const timezoneElement = compiled.querySelector('.flex.items-center.justify-between span');

    expect(timezoneElement).toBeFalsy();
  });

  it('should handle undefined availableDates', () => {
    component.availableDates = undefined;
    fixture.detectChanges();

    const calendarComponent = fixture.debugElement.query(
      sel => sel.componentInstance instanceof MockCalendarComponent
    ).componentInstance;

    expect(calendarComponent.availableDates).toBeUndefined();
  });

  it('should handle undefined selectedDate', () => {
    component.selectedDate = undefined;
    fixture.detectChanges();

    const calendarComponent = fixture.debugElement.query(
      sel => sel.componentInstance instanceof MockCalendarComponent
    ).componentInstance;

    expect(calendarComponent.selectedDate).toBeUndefined();
  });
});
