import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScheduleSidebarComponent } from './schedule-sidebar.component';
import { SessionPage } from '../../../../shared/models/session.types';

describe('ScheduleSidebarComponent', () => {
  let component: ScheduleSidebarComponent;
  let fixture: ComponentFixture<ScheduleSidebarComponent>;

  const mockSession: SessionPage = {
    date: '2024-01-15',
    time: '10:00',
    duration: 60,
    host: {
      photo: '/assets/images/host.jpg',
      firstName: 'John',
      lastName: 'Doe',
      profession: 'Software Engineer'
    },
    user: {
      email: 'user@example.com',
      firstName: 'Jane',
      lastName: 'Smith',
      timeZone: 'UTC'
    },
    service: {
      title: 'Technical Interview Preparation'
    }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScheduleSidebarComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ScheduleSidebarComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display host information when session is provided', () => {
    component.session = mockSession;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;

    expect(compiled.textContent).toContain('John Doe');
    expect(compiled.textContent).toContain('Software Engineer');
    expect(compiled.querySelector('img').src).toContain('host.jpg');
  });

  it('should display service title', () => {
    component.session = mockSession;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Technical Interview Preparation');
  });

  it('should display session duration', () => {
    component.session = mockSession;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('60min');
  });

  it('should handle null session gracefully', () => {
    component.session = null;
    fixture.detectChanges();

    expect(() => fixture.detectChanges()).not.toThrow();
  });

  it('should display "1-1 session" label', () => {
    component.session = mockSession;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('1-1 session');
  });

  it('should display "Google meets" text', () => {
    component.session = mockSession;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Google meets');
  });
});
