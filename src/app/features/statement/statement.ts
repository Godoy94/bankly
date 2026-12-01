import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  map,
  startWith,
  switchMap,
} from 'rxjs';
import { Transaction } from '../../core/models/transaction';
import { StatementStore, TypeFilter } from '../../core/services/statement-store';
import { TransactionApi } from '../../core/services/transaction-api';
import { TransactionRow } from './transaction-row/transaction-row';

@Component({
  selector: 'app-statement',
  imports: [AsyncPipe, CurrencyPipe, ReactiveFormsModule, TransactionRow],
  templateUrl: './statement.html',
  styleUrl: './statement.scss',
})
export class Statement {
  private api = inject(TransactionApi);
  private store = inject(StatementStore);

  search = new FormControl('', { nonNullable: true });

  private term$ = this.search.valueChanges.pipe(
    debounceTime(300),
    distinctUntilChanged(),
    startWith(''),
  );

  transactions$ = combineLatest([this.term$, this.store.filter$]).pipe(
    switchMap(([term, filter]) =>
      this.api
        .getAll(term)
        .pipe(map((list) => (filter === 'all' ? list : list.filter((t) => t.type === filter)))),
    ),
  );

  filter$ = this.store.filter$;
  setFilter(filter: TypeFilter) {
    this.store.setFilter(filter);
  }

  balance(list: Transaction[]): number {
    return list.reduce((sum, t) => (t.type === 'credit' ? sum + t.amount : sum - t.amount), 0);
  }
}