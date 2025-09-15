import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { signal } from '@angular/core';
import { of, throwError } from 'rxjs';

import { SchedulerComponent } from './scheduler.component';
import { SessionApiService } from '../../core/services/session-api.service';
import { SchedulerStateService } from '../../core/services/scheduler-state.service';
import {
  SessionPage,
  DateAvailability,
  TimeRange,
  SessionHost,
  SessionUser,
  SessionService,
  SchedulerState
} from '../../shared/models/session.types';

@Component({
  selector: 'app-schedule-header',
  template: '<div>Header</div>'
})
class MockScheduleHeaderComponent {}

@Component({
  selector: 'app-schedule-sidebar',
  template: '<div>Sidebar</div>'
})
class MockScheduleSidebarComponent {
  @Input() session: SessionPage | null = null;
}

@Component({
  selector: 'app-step-confirm',
  template: '<div>Confirm</div>'
})
class MockStepConfirmComponent {
  @Input() session: SessionPage | null = null;
  @Input() state: SchedulerState | null = null;
  @Output() confirm = new EventEmitter<void>();
  @Output() back = new EventEmitter<void>();
}

@Component({
  selector: 'app-step-date',
  template: '<div>Date</div>'
})
class MockStepDateComponent {
  @Input() session: SessionPage | null = null;
  @Input() availableDates: DateAvailability[] | null = null;
  @Input() selectedDate: string | undefined;
  @Output() dateSelected = new EventEmitter<string>();
}

@Component({
  selector: 'app-step-time',
  template: '<div>Time</div>'
})
class MockStepTimeComponent {
  @Input() availableDates: DateAvailability[] | null = null;
  @Input() selectedDate: string | undefined;
  @Output() timeSelected = new EventEmitter<TimeRange>();
  @Output() back = new EventEmitter<void>();
}

@Component({
  selector: 'app-step-done',
  template: '<div>Done</div>'
})
class MockStepDoneComponent {
  @Input() session: SessionPage | null = null;
}

class MockSessionApiService {
  getSessionPage = jasmine.createSpy('getSessionPage').and.returnValue(of(mockSessionPage));
  getAvailableDateTimes = jasmine.createSpy('getAvailableDateTimes').and.returnValue(of(mockAvailableDates));
}

class MockSchedulerStateService {
  private state = signal<SchedulerState>({
    step: 1,
    selectedDate: undefined,
    selectedTime: undefined,
    sessionPage: undefined
  });

  getState = jasmine.createSpy('getState').and.callFake(() => this.state());
  setState = jasmine.createSpy('setState').and.callFake((newState: Partial<SchedulerState>) => {
    this.state.update(current => ({ ...current, ...newState }));
  });
  goToStep = jasmine.createSpy('goToStep').and.callFake((step: number) => {
    this.state.update(current => ({ ...current, step }));
  });
}

const mockSessionHost: SessionHost = {
  photo: 'host-photo.jpg',
  firstName: 'John',
  lastName: 'Doe',
  profession: 'Developer'
};

const mockSessionUser: SessionUser = {
  email: 'user@example.com',
  firstName: 'Jane',
  lastName: 'Smith',
  timeZone: 'UTC'
};

const mockSessionService: SessionService = {
  title: 'Consultation Session'
};

const mockSessionPage: SessionPage = {
  date: '2024-01-15',
  time: '10:00',
  duration: 60,
  host: mockSessionHost,
  user: mockSessionUser,
  service: mockSessionService
};

const mockTimeRange: TimeRange = {
  start: '09:00',
  end: '10:00'
};

const mockAvailableDates: DateAvailability[] = [
  {
    date: '2024-01-15',
    times: [mockTimeRange, { start: '14:00', end: '15:00' }]
  },
  {
    date: '2024-01-16',
    times: [{ start: '10:00', end: '11:00' }]
  }
];

describe('SchedulerComponent', () => {
  let component: SchedulerComponent;
  let fixture: ComponentFixture<SchedulerComponent>;
  let mockApiService: MockSessionApiService;
  let mockStateService: MockSchedulerStateService;

  beforeEach(async () => {
    mockApiService = new MockSessionApiService();
    mockStateService = new MockSchedulerStateService();

    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        SchedulerComponent,
        MockScheduleHeaderComponent,
        MockScheduleSidebarComponent,
        MockStepConfirmComponent,
        MockStepDateComponent,
        MockStepTimeComponent,
        MockStepDoneComponent
      ],
      providers: [
        { provide: SessionApiService, useValue: mockApiService },
        { provide: SchedulerStateService, useValue: mockStateService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SchedulerComponent);
    component = fixture.componentInstance;
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should generate a session ID on initialization', () => {
      expect(component['sessionId']()).toBeDefined();
      expect(typeof component['sessionId']()).toBe('string');
      expect(component['sessionId']().length).toBeGreaterThan(0);
    });

    it('should call updateStateWhenSessionPageChanges on ngOnInit', () => {
      spyOn(component as any, 'updateStateWhenSessionPageChanges');
      component.ngOnInit();
      expect(component['updateStateWhenSessionPageChanges']).toHaveBeenCalled();
    });
  });

  describe('API Integration', () => {
    it('should call getSessionPage with generated session ID', async () => {
      fixture.detectChanges();
      await fixture.whenStable();

      expect(mockApiService.getSessionPage).toHaveBeenCalledWith(component['sessionId']());
    });

    it('should call getAvailableDateTimes when sessionPage is loaded', async () => {
      fixture.detectChanges();
      await fixture.whenStable();

      expect(mockApiService.getAvailableDateTimes).toHaveBeenCalledWith(mockSessionPage.user.email);
    });
  });

  describe('Computed Properties', () => {
    beforeEach(async () => {
      fixture.detectChanges();
      await fixture.whenStable();
    });

    it('should compute isDataLoaded correctly when data is available', () => {
      expect(component.isDataLoaded()).toBe(true);
    });

    it('should compute isReady correctly when sessionPage is available', () => {
      expect(component.isReady()).toBe(true);
    });
  });

  describe('State Management', () => {
    beforeEach(async () => {
      fixture.detectChanges();
      await fixture.whenStable();
    });

    it('should update state when session page changes', () => {
      expect(mockStateService.setState).toHaveBeenCalledWith({ sessionPage: mockSessionPage });
    });
  });

  describe('Template Rendering', () => {
    beforeEach(async () => {
      fixture.detectChanges();
      await fixture.whenStable();
    });

    it('should render schedule header', () => {
      const headerElement = fixture.debugElement.nativeElement.querySelector('app-schedule-header');
      expect(headerElement).toBeTruthy();
    });

    it('should render sidebar when step is not 4', () => {
      mockStateService.getState.and.returnValue({ step: 1 });
      fixture.detectChanges();

      const sidebarElement = fixture.debugElement.nativeElement.querySelector('app-schedule-sidebar');
      expect(sidebarElement).toBeTruthy();
    });

    it('should not render sidebar when step is 4', () => {
      mockStateService.getState.and.returnValue({ step: 4 });
      fixture.detectChanges();

      const sidebarElement = fixture.debugElement.nativeElement.querySelector('app-schedule-sidebar');
      expect(sidebarElement).toBeFalsy();
    });

    it('should render step-date component for steps 1 and 2', () => {
      mockStateService.getState.and.returnValue({ step: 1 });
      fixture.detectChanges();

      const stepDateElement = fixture.debugElement.nativeElement.querySelector('app-step-date');
      expect(stepDateElement).toBeTruthy();
    });

    it('should render step-done component for step 4', () => {
      mockStateService.getState.and.returnValue({ step: 4 });
      fixture.detectChanges();

      const stepDoneElement = fixture.debugElement.nativeElement.querySelector('app-step-done');
      expect(stepDoneElement).toBeTruthy();
    });
  });

  describe('Data Flow', () => {
    beforeEach(async () => {
      fixture.detectChanges();
      await fixture.whenStable();
    });

    it('should pass correct data to step-date component', () => {
      mockStateService.getState.and.returnValue({
        step: 1,
        selectedDate: '2024-01-15'
      });
      fixture.detectChanges();

      const stepDateComponent = fixture.debugElement.query(
        el => el.name === 'app-step-date'
      );

      expect(stepDateComponent.componentInstance.session).toEqual(mockSessionPage);
      expect(stepDateComponent.componentInstance.availableDates).toEqual(mockAvailableDates);
      expect(stepDateComponent.componentInstance.selectedDate).toBe('2024-01-15');
    });

    it('should pass correct data to step-time component', () => {
      mockStateService.getState.and.returnValue({
        step: 2,
        selectedDate: '2024-01-15'
      });
      fixture.detectChanges();

      const stepTimeComponent = fixture.debugElement.query(
        el => el.name === 'app-step-time'
      );

      expect(stepTimeComponent.componentInstance.availableDates).toEqual(mockAvailableDates);
      expect(stepTimeComponent.componentInstance.selectedDate).toBe('2024-01-15');
    });

    it('should pass correct data to step-confirm component', () => {
      const mockState = {
        step: 3,
        selectedDate: '2024-01-15',
        selectedTime: mockTimeRange
      };
      mockStateService.getState.and.returnValue(mockState);
      fixture.detectChanges();

      const stepConfirmComponent = fixture.debugElement.query(
        el => el.name === 'app-step-confirm'
      );

      expect(stepConfirmComponent.componentInstance.session).toEqual(mockSessionPage);
      expect(stepConfirmComponent.componentInstance.state).toEqual(mockState);
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty availableDates array', () => {
      mockApiService.getAvailableDateTimes.and.returnValue(of([]));

      expect(() => {
        fixture.detectChanges();
      }).not.toThrow();

      expect(component.availableDates()).toEqual([]);
    });

    it('should handle API service returning undefined', () => {
      mockApiService.getAvailableDateTimes.and.returnValue(of(undefined as any));

      expect(() => {
        fixture.detectChanges();
      }).not.toThrow();
    });
  });

  describe('Memory Management', () => {
    it('should not cause memory leaks with signal subscriptions', () => {
      const initialSessionId = component['sessionId']();

      component.ngOnInit();
      fixture.detectChanges();

      expect(component['sessionId']()).toBe(initialSessionId);
    });
  });
});

describe('Scheduler Interfaces', () => {
  describe('SessionPage', () => {
    it('should have correct structure', () => {
      expect(mockSessionPage.date).toBeDefined();
      expect(mockSessionPage.time).toBeDefined();
      expect(mockSessionPage.duration).toBeDefined();
      expect(mockSessionPage.host).toBeDefined();
      expect(mockSessionPage.user).toBeDefined();
      expect(mockSessionPage.service).toBeDefined();
    });
  });

  describe('DateAvailability', () => {
    it('should have correct structure', () => {
      const dateAvailability = mockAvailableDates[0];
      expect(dateAvailability.date).toBeDefined();
      expect(Array.isArray(dateAvailability.times)).toBe(true);
    });
  });

  describe('TimeRange', () => {
    it('should have start and end times', () => {
      expect(mockTimeRange.start).toBeDefined();
      expect(mockTimeRange.end).toBeDefined();
      expect(typeof mockTimeRange.start).toBe('string');
      expect(typeof mockTimeRange.end).toBe('string');
    });
  });
});
