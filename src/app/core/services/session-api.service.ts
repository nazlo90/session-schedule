import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { EMPTY, Observable, throwError } from 'rxjs';
import { map, catchError, shareReplay } from 'rxjs/operators';
import { GET_SESSION_PAGE, GET_AVAILABLE_DATE_TIMES } from '../graphql/queries';
import {
  SessionPage,
  DateAvailability,
  GetSessionPageResponse,
  GetAvailableDateTimesResponse
} from '../../shared/models/session.types';

@Injectable({ providedIn: 'root' })
export class SessionApiService {
  constructor(private apollo: Apollo) {}

  getSessionPage(id: string): Observable<SessionPage> {
    if (!id) return EMPTY;

    return this.apollo.watchQuery<GetSessionPageResponse>({
      query: GET_SESSION_PAGE,
      variables: { id: id.trim() },
      errorPolicy: 'all',
      fetchPolicy: 'cache-and-network'
    }).valueChanges.pipe(
      map(result => result.data.getSessionPage || []),
      catchError(error => throwError(() => error)),
      shareReplay(1)
    );
  }

  getAvailableDateTimes(userId: string): Observable<DateAvailability[]> {
    if (!userId) return EMPTY;

    return this.apollo.watchQuery<GetAvailableDateTimesResponse>({
      query: GET_AVAILABLE_DATE_TIMES,
      variables: { userId: userId.trim() },
      errorPolicy: 'all',
      fetchPolicy: 'network-only'
    }).valueChanges.pipe(
      map(result => result.data.getAvailableDateTimes || []),
      catchError(error => throwError(() => error))
    );
  }
}
