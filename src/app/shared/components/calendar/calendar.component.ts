import { Component, ChangeDetectionStrategy, Input, Output, EventEmitter } from '@angular/core';
import { DatePipe } from '@angular/common';
import {
  provideCalendar,
  CalendarView,
  CalendarPreviousViewDirective,
  CalendarNextViewDirective,
  CalendarMonthViewComponent,
  CalendarDatePipe,
  DateAdapter,
} from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { DateAvailability } from '../../../shared/models/session.types';

@Component({
  selector: 'app-calendar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: 'calendar.component.html',
  styleUrls: ['calendar.component.scss'],
  imports: [
    DatePipe,
    CalendarPreviousViewDirective,
    CalendarNextViewDirective,
    CalendarMonthViewComponent,
    CalendarDatePipe,
  ],
  providers: [
    provideCalendar({ provide: DateAdapter, useFactory: adapterFactory }),
  ],
})
export class CalendarComponent {
  @Input() selectedDate!: string | undefined;
  @Input() availableDates: DateAvailability[] | undefined = [];
  @Output() dateSelected = new EventEmitter<string>();

  view: CalendarView = CalendarView.Month;
  CalendarView = CalendarView;
  viewDate: Date = new Date();
  customDayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  dayClicked({ date, inMonth }: { date: Date, inMonth: boolean }): void {
    if (this.isAvailable(date) && inMonth) {
      this.dateSelected.emit(this.formatDateTZAgnostic(date));
    }
  }

  isAvailable(date: Date): boolean {
    return !!this.availableDates?.find(d => d.date === this.formatDateTZAgnostic(date));
  }

  isSelected(date: Date): boolean {
    return !!this.selectedDate && this.selectedDate === this.formatDateTZAgnostic(date);
  }

  private formatDateTZAgnostic(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}
