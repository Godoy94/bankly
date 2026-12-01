import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type TypeFilter = 'all' | 'credit' | 'debit';

@Injectable({ providedIn: 'root' })
export class StatementStore {
  private filterSubject = new BehaviorSubject<TypeFilter>('all');

  filter$ = this.filterSubject.asObservable();

  setFilter(filter: TypeFilter) {
    this.filterSubject.next(filter);
  }
}