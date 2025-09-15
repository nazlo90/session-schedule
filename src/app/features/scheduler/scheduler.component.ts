import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap, of, filter } from 'rxjs';
import { SessionPage, DateAvailability } from '../../shared/models/session.types';
import { SessionApiService } from '../../core/services/session-api.service';
import { SchedulerStateService } from '../../core/services/scheduler-state.service';
import { ViewportService } from '../../core/services/viewport.service';
import { ScheduleHeaderComponent } from './components/schedule-header/schedule-header.component';
import { ScheduleSidebarComponent } from './components/schedule-sidebar/schedule-sidebar.component';
import { StepConfirmComponent } from './components/step-confirm/step-confirm.component';
import { StepDateComponent } from './components/step-date/step-date.component';
import { StepTimeComponent } from './components/step-time/step-time.component';
import { StepDoneComponent } from './components/step-done/step-done.component';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-scheduler',
  templateUrl: './scheduler.component.html',
  imports: [
    CommonModule,
    ScheduleHeaderComponent,
    ScheduleSidebarComponent,
    StepConfirmComponent,
    StepDateComponent,
    StepTimeComponent,
    StepDoneComponent
  ],
})
export class SchedulerComponent implements OnInit {
  private readonly api = inject(SessionApiService);
  public readonly state = inject(SchedulerStateService);
  public readonly viewport = inject(ViewportService);
  private readonly sessionId = signal(uuidv4());

  readonly sessionPage = toSignal<SessionPage | null>(
    of(this.sessionId()).pipe(
      switchMap(sessionId => this.api.getSessionPage(sessionId))
    ),
    { initialValue: null }
  );

  readonly availableDates = toSignal<DateAvailability[]>(
    toObservable(this.sessionPage).pipe(
      filter((sessionPage): sessionPage is SessionPage => sessionPage !== null),
      switchMap(sessionPage => this.api.getAvailableDateTimes(sessionPage.user.email))
    )
  );

  readonly isDataLoaded = computed(() =>
    this.sessionPage() !== null && !!this.availableDates()?.length
  );

  readonly isReady = computed(() =>
    this.sessionPage() !== null
  );

  ngOnInit(): void {
    this.updateStateWhenSessionPageChanges();
  }

  private updateStateWhenSessionPageChanges(): void {
    const sessionPage = this.sessionPage();
    if (sessionPage) {
      this.state.setState({ sessionPage });
    }
  }
}
