import { Component } from '@angular/core';

@Component({
  selector: 'app-schedule-header',
  template: `
    <div class="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 rounded-t-xl">
      <h1 class="text-lg font-semibold text-black">Schedule session</h1>
      <div class="flex items-center gap-2 bg-purple-900 text-white px-4 py-2 rounded-md">
        <span class="text-xs font-semibold">POWERED BY</span>
        <img src="/assets/images/logo.svg" alt="">
      </div>
    </div>
  `
})
export class ScheduleHeaderComponent {}
