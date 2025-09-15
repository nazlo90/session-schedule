import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DateAvailability, SessionPage } from '../../../../shared/models/session.types';
import { CalendarComponent } from '../../../../shared/components/calendar/calendar.component';
import { getCurrentTimezone } from '../../../../shared/utils/current-timezone';

@Component({
  selector: 'app-step-date',
  imports: [CalendarComponent],
  template: `
    <div class="w-full lg:w-[400px] bg-white border-r border-gray-100 p-5 flex flex-col gap-4">
      <div class="flex flex-col gap-4">
        <div class="flex flex-col gap-2">
          <h3 class="text-base font-semibold text-black">Select date:</h3>
          <p class="text-xs text-gray-600">Select a date to see the available time slots on that day</p>
        </div>

        <app-calendar [availableDates]="availableDates" [selectedDate]="selectedDate" (dateSelected)="dateSelected.emit($event)"></app-calendar>
      </div>

      <div class="flex flex-col gap-0.5">
        <p class="text-xs font-medium text-black">Time Zone</p>
        <div class="flex items-center justify-between">
          @if (session) {
            <span class="text-xs font-medium text-black">{{ getCurrentTimezone(session.user.timeZone).long }}</span>
          }
        </div>
      </div>
    </div>
  `
})
export class StepDateComponent {
  @Input() session!: SessionPage | null;
  @Input() selectedDate!: string | undefined;
  @Input() availableDates: DateAvailability[] | undefined = [];
  @Output() dateSelected = new EventEmitter<string>();

  getCurrentTimezone = getCurrentTimezone;
}
