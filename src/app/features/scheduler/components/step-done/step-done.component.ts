import { Component, Input } from '@angular/core';
import { SessionPage } from '../../../../shared/models/session.types';

@Component({
  selector: 'app-step-done',
  template: `
    <div class="flex flex-col justify-center items-center gap-4">
      <div class="flex flex-col items-center p-10 px-4 gap-6 w-[100%]">

        <div class="flex flex-col items-center gap-2">
          <img src="/assets/images/check-circle.svg" alt="">
          <div class="font-inter font-semibold text-[21px] leading-[125%] text-black text-center">
            Booking Successful
          </div>
        </div>


        <div class="flex flex-col items-center px-4 gap-5 bg-white rounded-lg w-[100%]">
          <img [src]="session?.host?.photo" alt="host" class="w-30 h-30 rounded-full object-cover" />

          <div class="flex flex-col items-center gap-1">
            <div class="font-inter font-bold text-[17px] leading-[21px] text-black text-center">
              {{ session?.host?.firstName }} {{ session?.host?.lastName }}
            </div>
            <div class="font-inter font-normal text-[14px] leading-[17px] text-black text-center">
              {{ session?.host?.profession }}
            </div>
          </div>

          <div class="w-full h-[2px] bg-[#EDEDED]"></div>

          <div class="font-inter font-semibold text-[21px] leading-[125%] text-black text-center">
            Take your growth to the next level
          </div>

          <button class="flex justify-center items-center px-6 py-2 gap-2.5 border border-[#E0E0E0] rounded-full font-inter font-semibold text-[15px] text-[#220936]">
            Join Vibly
          </button>
        </div>

      </div>
    </div>
  `
})
export class StepDoneComponent {
  @Input() session!: SessionPage | null;
}
