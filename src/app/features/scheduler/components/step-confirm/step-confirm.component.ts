import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DatePipe } from '@angular/common';
import { SchedulerState, SessionPage } from '../../../../shared/models/session.types';
import { AmPmTimePipe } from '../../../../shared/pipes/ampmTime.pipe';
import { getCurrentTimezone } from '../../../../shared/utils/current-timezone';

@Component({
  selector: 'app-step-confirm',
  imports: [DatePipe, AmPmTimePipe],
  template: `
    <div class="p-10 gap-8 bg-white border-r border-[#F2F2F2] flex flex-col">
      <div class="gap-3 flex flex-col">
        <span class="font-inter font-semibold text-[21px] leading-[125%] text-black">Confirm booking</span>

        <div class="flex justify-between gap-2">
          <span class="font-inter font-semibold text-[15px] leading-[150%] text-black">
            {{ state.selectedDate ? (state.selectedDate+':00:00Z' | date:'EEEE, d MMMM y':'UTC') : 'No date selected' }}
            <br>
            {{ state.selectedTime?.start | ampmTime }} - {{ state.selectedTime?.end | ampmTime }} ({{ getCurrentTimezone(session?.user?.timeZone).short }})
            <br>
            <span class="font-normal">
              {{ getCurrentTimezone(session?.user?.timeZone).long }}
            </span>
          </span>
          <span class="font-inter font-semibold text-[15px] leading-[150%] text-black">
            {{ session?.user?.firstName }} {{ session?.user?.lastName }}
            <br>
            <span class="font-normal">
              {{ session?.user?.email }}
            </span>
          </span>
        </div>

        <p class="font-inter font-normal text-[12px] leading-[125%] text-[#505050]">
          We will send you a confirmation email with the session details and meeting link.
        </p>
      </div>

      <div class="flex justify-between gap-6">
        <button
          class="flex justify-center items-center px-6 py-2.5 gap-2.5 h-[48px] border border-[#E0E0E0] rounded-full font-inter font-semibold text-[15px] leading-[100%] text-[#220936] cursor-pointer"
          (click)="back.emit()"
        >Back</button>
        <button
          class="flex justify-center items-center px-8 py-3 gap-2.5 h-[48px] bg-black rounded-full font-inter font-bold text-[17px] leading-[21px] text-white cursor-pointer"
          (click)="confirm.emit()"
        >Confirm</button>
      </div>
    </div>
  `
})
export class StepConfirmComponent {
  @Input() session!: SessionPage | null;
  @Input() state!: SchedulerState;
  @Output() confirm = new EventEmitter<void>();
  @Output() back = new EventEmitter<void>();

  getCurrentTimezone = getCurrentTimezone;
}
