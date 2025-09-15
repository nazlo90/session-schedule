import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject, fromEvent, map, startWith } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ViewportService {
  private readonly MOBILE_BREAKPOINT = 1024;
  private isMobileSubject = new BehaviorSubject<boolean>(window.innerWidth < this.MOBILE_BREAKPOINT);
  isMobile$ = this.isMobileSubject.asObservable();

  constructor(private ngZone: NgZone) {
    this.ngZone.runOutsideAngular(() => {
      fromEvent(window, 'resize')
        .pipe(
          map(() => window.innerWidth < this.MOBILE_BREAKPOINT),
          startWith(window.innerWidth < this.MOBILE_BREAKPOINT)
        )
        .subscribe(isMobile => {
          this.ngZone.run(() => this.isMobileSubject.next(isMobile));
        });
    });
  }

  get isMobile(): boolean {
    return this.isMobileSubject.value;
  }
}