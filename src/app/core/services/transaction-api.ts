import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Transaction } from '../models/transaction';

@Injectable({ providedIn: 'root' })
export class TransactionApi {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/transactions.json';

  getAll(term = ''): Observable<Transaction[]> {
    const search = term.trim().toLowerCase();

    return this.http
      .get<Transaction[]>(this.url)
      .pipe(map((list) => list.filter((t) => t.description.toLowerCase().includes(search))));
  }
}