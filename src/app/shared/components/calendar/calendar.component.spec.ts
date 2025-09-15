import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalendarComponent } from './calendar.component';
import { DateAvailability } from '../../models/session.types';
import { provideCalendar, CalendarView, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';

describe('CalendarComponent', () => {
  let component: CalendarComponent;
  let fixture: ComponentFixture<CalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalendarComponent],
      providers: [
        provideCalendar({ provide: DateAdapter, useFactory: adapterFactory }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.view).toBe(CalendarView.Month);
    expect(component.viewDate).toBeInstanceOf(Date);
    expect(component.customDayNames).toEqual(['S', 'M', 'T', 'W', 'T', 'F', 'S']);
    expect(component.availableDates).toEqual([]);
  });

  it('should accept selectedDate input', () => {
    const testDate = '2024-01-15';
    component.selectedDate = testDate;
    expect(component.selectedDate).toBe(testDate);
  });

  it('should accept availableDates input', () => {
    const testDates: DateAvailability[] = [
      { date: '2024-01-15', times: [] },
      { date: '2024-01-16', times: [] }
    ];
    component.availableDates = testDates;
    expect(component.availableDates).toEqual(testDates);
  });

  it('should emit dateSelected when a valid date is clicked', () => {
    spyOn(component.dateSelected, 'emit');
    const testDate = new Date('2024-01-15');
    const mockAvailableDates: DateAvailability[] = [
      { date: '2024-01-15', times: [] }
    ];
    component.availableDates = mockAvailableDates;

    component.dayClicked({ date: testDate, inMonth: true });

    expect(component.dateSelected.emit).toHaveBeenCalledWith('2024-01-15');
  });

  it('should not emit dateSelected when date is not available', () => {
    spyOn(component.dateSelected, 'emit');
    const testDate = new Date('2024-01-15');
    component.availableDates = [];

    component.dayClicked({ date: testDate, inMonth: true });

    expect(component.dateSelected.emit).not.toHaveBeenCalled();
  });

  it('should not emit dateSelected when date is not in current month', () => {
    spyOn(component.dateSelected, 'emit');
    const testDate = new Date('2024-01-15');
    const mockAvailableDates: DateAvailability[] = [
      { date: '2024-01-15', times: [] }
    ];
    component.availableDates = mockAvailableDates;

    component.dayClicked({ date: testDate, inMonth: false });

    expect(component.dateSelected.emit).not.toHaveBeenCalled();
  });

  it('should correctly identify available dates', () => {
    const mockAvailableDates: DateAvailability[] = [
      { date: '2024-01-15', times: [] },
      { date: '2024-01-16', times: [] }
    ];
    component.availableDates = mockAvailableDates;

    expect(component.isAvailable(new Date('2024-01-15'))).toBe(true);
    expect(component.isAvailable(new Date('2024-01-16'))).toBe(true);
    expect(component.isAvailable(new Date('2024-01-17'))).toBe(false);
  });

  it('should correctly identify selected dates', () => {
    component.selectedDate = '2024-01-15';

    expect(component.isSelected(new Date('2024-01-15'))).toBe(true);
    expect(component.isSelected(new Date('2024-01-16'))).toBe(false);
  });

  it('should format dates correctly in timezone agnostic format', () => {
    const testDate = new Date(2024, 0, 15);
    const formatted = component['formatDateTZAgnostic'](testDate);
    expect(formatted).toBe('2024-01-15');
  });

  it('should handle edge case dates correctly', () => {
    const testDate = new Date(2024, 11, 31);
    const formatted = component['formatDateTZAgnostic'](testDate);
    expect(formatted).toBe('2024-12-31');
  });

  it('should handle single digit months and days', () => {
    const testDate = new Date(2024, 0, 5); // January 5, 2024 (month is 0-indexed)
    const formatted = component['formatDateTZAgnostic'](testDate);
    expect(formatted).toBe('2024-01-05');
  });
});
