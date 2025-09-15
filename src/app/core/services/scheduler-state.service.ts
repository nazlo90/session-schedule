import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { SchedulerState } from '../../shared/models/session.types';

@Injectable({ providedIn: 'root' })
export class SchedulerStateService {
  private _state = new BehaviorSubject<SchedulerState>({ step: 1 });
  state$ = this._state.asObservable();

  getState() { return this._state.getValue(); }
  setState(partial: Partial<SchedulerState>) {
    this._state.next({ ...this._state.getValue(), ...partial });
  }

  reset() {
    this._state.next({ step: 1 });
  }

  goToStep(step: number) {
    this.setState({ step });
  }
}
