import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Transaction } from '../models/transaction';
import { TransactionApi } from './transaction-api';

describe('TransactionApi', () => {
  let api: TransactionApi;
  let http: HttpTestingController;

  const data: Transaction[] = [
    { id: 1, description: 'Salário', amount: 6000, type: 'credit', date: '2026-11-05' },
    { id: 2, description: 'Aluguel', amount: 1800, type: 'debit', date: '2026-11-06' },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    api = TestBed.inject(TransactionApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('busca todas as transações', () => {
    let result: Transaction[] = [];

    api.getAll().subscribe((list) => (result = list));
    http.expectOne('/api/transactions.json').flush(data);

    expect(result.length).toBe(2);
  });

  it('filtra pela descrição sem diferenciar maiúsculas', () => {
    let result: Transaction[] = [];

    api.getAll('ALUG').subscribe((list) => (result = list));
    http.expectOne('/api/transactions.json').flush(data);

    expect(result.map((t) => t.description)).toEqual(['Aluguel']);
  });
});