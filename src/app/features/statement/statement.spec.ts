import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Transaction } from '../../core/models/transaction';
import { Statement } from './statement';

describe('Statement', () => {
  let fixture: ComponentFixture<Statement>;
  let http: HttpTestingController;

  const data: Transaction[] = [
    { id: 1, description: 'Salário', amount: 1000, type: 'credit', date: '2026-11-05' },
    { id: 2, description: 'Aluguel', amount: 300, type: 'debit', date: '2026-11-06' },
    { id: 3, description: 'Freelance', amount: 200, type: 'credit', date: '2026-11-07' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Statement],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Statement);
    http = TestBed.inject(HttpTestingController);

    fixture.detectChanges();
    http.expectOne('/api/transactions.json').flush(data);
    fixture.detectChanges();
  });

  afterEach(() => {
    http.verify();
  });

  it('mostra uma linha para cada transação', () => {
    const rows = fixture.nativeElement.querySelectorAll('app-transaction-row');
    expect(rows.length).toBe(3);
  });

  it('mostra só as entradas ao escolher o filtro Entradas', () => {
    fixture.componentInstance.setFilter('credit');
    fixture.detectChanges();
    http.expectOne('/api/transactions.json').flush(data);
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('app-transaction-row');
    expect(rows.length).toBe(2);
  });

  it('calcula o saldo somando entradas e subtraindo saídas', () => {
    expect(fixture.componentInstance.balance(data)).toBe(900);
  });
});