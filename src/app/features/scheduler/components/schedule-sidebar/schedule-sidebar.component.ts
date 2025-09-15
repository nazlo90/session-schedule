import { Component, Input } from '@angular/core';
import { SessionPage } from '../../../../shared/models/session.types';

@Component({
  selector: 'app-schedule-sidebar',
  template: `
    <div class="w-[280px] bg-white border-r border-gray-100 p-5 flex flex-col gap-6">
      <div class="flex items-center gap-3">
        <img [src]="session?.host?.photo" alt="host" class="w-20 h-20 rounded-full object-cover" />
        <div class="flex-1">
          <h2 class="text-lg font-bold text-black">
            {{ session?.host?.firstName }} {{ session?.host?.lastName }}
          </h2>
          <p class="text-sm text-black">
            {{ session?.host?.profession }}
          </p>
        </div>
      </div>

      <div class="flex flex-col gap-1.5">
        <p class="text-xs font-semibold text-black">1-1 session</p>
        <h3 class="text-m font-medium text-black">{{ session?.service?.title }}</h3>
      </div>

      <div class="flex flex-col gap-3">
        <div class="flex items-center gap-3">
          <img src="/assets/images/clock.svg" class="w-6 h-6" alt="">
          <span class="text-sm font-medium text-black">{{ session?.duration }}min</span>
        </div>
        <div class="flex items-center gap-3">
          <img src="/assets/images/meets.svg" class="w-6 h-6" alt="">
          <span class="text-sm font-medium text-black">Google meets</span>
        </div>
      </div>
    </div>
  `
})
export class ScheduleSidebarComponent {
  @Input() session!: SessionPage | null;
}
