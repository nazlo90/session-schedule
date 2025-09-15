import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DatePipe } from '@angular/common';
import { DateAvailability, TimeRange } from '../../../../shared/models/session.types';
import { AmPmTimePipe } from '../../../../shared/pipes/ampmTime.pipe';

@Component({
  selector: 'app-step-time',
  imports: [DatePipe, AmPmTimePipe],
  template: `
    <div class="flex flex-col items-start p-5 gap-4 bg-white border-r border-[#F2F2F2]">
      <div class="px-6 py-3 gap-2.5 w-[100%] bg-[#EFEFEF] rounded-md font-inter font-semibold text-[12px] leading-[15px] text-black">
        {{ selectedDate ? (selectedDate+':00:00Z' | date:'EEEE, d MMMM y':'UTC') : 'Select a date' }}
      </div>

      <div class="font-inter font-semibold text-[15px] leading-[19px] text-black">
        Select time:
      </div>

      <div class="flex flex-col items-start gap-1 w-[100%] overflow-y-scroll">
        @if (times.length) {
          @for (time of times; track $index) {
            <button
              class="flex flex-row justify-center items-center px-3 py-2 h-[34px] w-[100%] bg-white border border-[#DEE0E8] rounded-md cursor-pointer"
              (click)="choose(time)"
            >
              <span class="font-inter font-semibold text-[15px] leading-[18px] text-[#220936]">{{ time.start | ampmTime }}</span>
            </button>
          }
        }
      </div>
    </div>
  `
})
export class StepTimeComponent {
  @Input() availableDates: DateAvailability[] | undefined = [];
  @Input() selectedDate!: string | undefined;
  @Output() timeSelected = new EventEmitter<TimeRange>();
  @Output() back = new EventEmitter<void>();

  get times() {
    return this.availableDates?.find(d => d.date === this.selectedDate)?.times || [];
  }

  choose(timeStr: TimeRange) {
    this.timeSelected.emit(timeStr);
  }
}
