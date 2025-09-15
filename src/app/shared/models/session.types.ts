export interface SchedulerState {
  step: number;
  selectedDate?: string;
  selectedTime?: TimeRange;
  sessionPage?: SessionPage;
}

export interface SessionPage {
  date: string;
  time: string;
  duration: number;
  host: SessionHost;
  user: SessionUser;
  service: SessionService;
}

export interface SessionHost {
  photo: string;
  firstName: string;
  lastName: string;
  profession: string;
}

export interface SessionUser {
  email: string;
  firstName: string;
  lastName: string;
  timeZone: string;
}

export interface SessionService {
  title: string;
}

export interface DateAvailability {
  date: string;
  times: TimeRange[];
}

export interface TimeRange {
  start: string;
  end: string;
}

export interface GetSessionPageResponse {
  getSessionPage: SessionPage;
}

export interface GetAvailableDateTimesResponse {
  getAvailableDateTimes: DateAvailability[];
}

export interface GetSessionPageInput {
  id: string;
}

export interface GetAvailableDateTimesInput {
  userId: string;
}
