import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StepTimeComponent } from './step-time.component';
import { DateAvailability, TimeRange } from '../../../../shared/models/session.types';
import { DatePipe } from '@angular/common';
import { AmPmTimePipe } from '../../../../shared/pipes/ampmTime.pipe';

describe('StepTimeComponent', () => {
  let component: StepTimeComponent;
  let fixture: ComponentFixture<StepTimeComponent>;

  const mockTimeRange: TimeRange = {
    start: '09:00',
    end: '10:00'
  };

  const mockAvailableDates: DateAvailability[] = [
    {
      date: '2024-01-15',
      times: [
        { start: '09:00', end: '10:00' },
        { start: '10:00', end: '11:00' },
        { start: '14:00', end: '15:00' }
      ]
    },
    {
      date: '2024-01-16',
      times: [
        { start: '11:00', end: '12:00' },
        { start: '15:00', end: '16:00' }
      ]
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepTimeComponent, DatePipe, AmPmTimePipe]
    }).compileComponents();

    fixture = TestBed.createComponent(StepTimeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display selected date when provided', () => {
    component.selectedDate = '2024-01-15';
    component.availableDates = mockAvailableDates;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Monday, 15 January 2024');
  });

  it('should display "Select time:" label', () => {
    component.selectedDate = '2024-01-15';
    component.availableDates = mockAvailableDates;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Select time:');
  });

  it('should display available times for selected date', () => {
    component.selectedDate = '2024-01-15';
    component.availableDates = mockAvailableDates;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const timeButtons = compiled.querySelectorAll('button');

    expect(timeButtons.length).toBe(3);

    expect(compiled.textContent).toContain('9:00 AM');
    expect(compiled.textContent).toContain('10:00 AM');
    expect(compiled.textContent).toContain('2:00 PM');
  });

  it('should emit timeSelected event when a time is chosen', () => {
    spyOn(component.timeSelected, 'emit');

    component.selectedDate = '2024-01-15';
    component.availableDates = mockAvailableDates;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const firstTimeButton = compiled.querySelector('button');

    firstTimeButton.click();

    expect(component.timeSelected.emit).toHaveBeenCalledWith({ start: '09:00', end: '10:00' });
  });

  it('should return empty array when no available dates match selected date', () => {
    component.selectedDate = '2024-01-20';
    component.availableDates = mockAvailableDates;

    expect(component.times).toEqual([]);
  });

  it('should return empty array when availableDates is undefined', () => {
    component.selectedDate = '2024-01-15';
    component.availableDates = undefined;

    expect(component.times).toEqual([]);
  });

  it('should return empty array when selectedDate is undefined', () => {
    component.selectedDate = undefined;
    component.availableDates = mockAvailableDates;

    expect(component.times).toEqual([]);

    expect(() => fixture.detectChanges()).not.toThrow();
  });

  it('should handle empty availableDates array', () => {
    component.selectedDate = '2024-01-15';
    component.availableDates = [];

    expect(component.times).toEqual([]);

    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    const timeButtons = compiled.querySelectorAll('button');
    expect(timeButtons.length).toBe(0);
  });

  it('should not display time buttons when no times available', () => {
    const emptyAvailableDates: DateAvailability[] = [
      {
        date: '2024-01-15',
        times: []
      }
    ];

    component.selectedDate = '2024-01-15';
    component.availableDates = emptyAvailableDates;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const timeButtons = compiled.querySelectorAll('button');
    expect(timeButtons.length).toBe(0);
  });

  it('should have proper CSS classes on time buttons', () => {
    component.selectedDate = '2024-01-15';
    component.availableDates = mockAvailableDates;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const timeButton = compiled.querySelector('button');

    expect(timeButton.classList.contains('flex')).toBeTruthy();
    expect(timeButton.classList.contains('flex-row')).toBeTruthy();
    expect(timeButton.classList.contains('justify-center')).toBeTruthy();
    expect(timeButton.classList.contains('items-center')).toBeTruthy();
    expect(timeButton.classList.contains('cursor-pointer')).toBeTruthy();
  });

  it('should handle multiple date selections correctly', () => {
    component.availableDates = mockAvailableDates;

    component.selectedDate = '2024-01-15';
    expect(component.times.length).toBe(3);

    component.selectedDate = '2024-01-16';
    expect(component.times.length).toBe(2);
  });

  it('should format date correctly with UTC timezone', () => {
    component.selectedDate = '2024-01-15';
    component.availableDates = mockAvailableDates;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const dateDisplay = compiled.querySelector('.bg-\\[\\#EFEFEF\\]');
    expect(dateDisplay.textContent).toContain('Monday, 15 January 2024');
  });

  it('should handle edge case with invalid date format', () => {
    component.selectedDate = 'invalid-date';
    component.availableDates = mockAvailableDates;

    expect(component.times).toEqual([]);
  });
});
