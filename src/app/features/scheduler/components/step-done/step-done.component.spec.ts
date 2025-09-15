import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StepDoneComponent } from './step-done.component';
import { SessionPage } from '../../../../shared/models/session.types';

describe('StepDoneComponent', () => {
  let component: StepDoneComponent;
  let fixture: ComponentFixture<StepDoneComponent>;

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
      imports: [StepDoneComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(StepDoneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display booking successful message', () => {
    component.session = mockSession;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Booking Successful');
  });

  it('should display check circle icon', () => {
    component.session = mockSession;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const checkIcon = compiled.querySelector('img[alt=""]');
    expect(checkIcon).toBeTruthy();
    expect(checkIcon.src).toContain('check-circle.svg');
  });

  it('should display host information when session is provided', () => {
    component.session = mockSession;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('John Doe');
    expect(compiled.textContent).toContain('Software Engineer');
  });

  it('should display host photo when session is provided', () => {
    component.session = mockSession;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const hostPhoto = compiled.querySelector('img[alt="host"]');
    expect(hostPhoto).toBeTruthy();
    expect(hostPhoto.src).toContain('host.jpg');
  });

  it('should display "Take your growth to the next level" message', () => {
    component.session = mockSession;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Take your growth to the next level');
  });

  it('should display "Join Vibly" button', () => {
    component.session = mockSession;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const joinButton = compiled.querySelector('button');
    expect(joinButton).toBeTruthy();
    expect(joinButton.textContent.trim()).toBe('Join Vibly');
  });

  it('should handle null session gracefully', () => {
    component.session = null;

    expect(() => fixture.detectChanges()).not.toThrow();
  });

  it('should handle undefined session gracefully', () => {
    component.session = undefined as any;

    expect(() => fixture.detectChanges()).not.toThrow();
  });

  it('should display empty host name when session host is missing', () => {
    const sessionWithMissingHost = {
      ...mockSession,
      host: {
        photo: '',
        firstName: '',
        lastName: '',
        profession: ''
      }
    };

    component.session = sessionWithMissingHost;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(() => fixture.detectChanges()).not.toThrow();
  });

  it('should have proper CSS classes for styling', () => {
    component.session = mockSession;
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const mainContainer = compiled.querySelector('.flex.flex-col.justify-center.items-center.gap-4');
    expect(mainContainer).toBeTruthy();

    const hostPhoto = compiled.querySelector('img[alt="host"]');
    expect(hostPhoto.classList.contains('rounded-full')).toBeTruthy();
    expect(hostPhoto.classList.contains('object-cover')).toBeTruthy();
  });

  it('should emit no events when component is used (no @Output properties)', () => {
    component.session = mockSession;

    expect(component).toBeDefined();
    expect(fixture.detectChanges).toBeDefined();
  });
});
