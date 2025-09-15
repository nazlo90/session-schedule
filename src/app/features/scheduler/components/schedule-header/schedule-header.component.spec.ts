import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScheduleHeaderComponent } from './schedule-header.component';

describe('ScheduleHeaderComponent', () => {
  let component: ScheduleHeaderComponent;
  let fixture: ComponentFixture<ScheduleHeaderComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScheduleHeaderComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ScheduleHeaderComponent);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
})
