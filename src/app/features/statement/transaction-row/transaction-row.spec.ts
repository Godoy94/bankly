import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Transaction } from '../../../core/models/transaction';
import { TransactionRow } from './transaction-row';

describe('TransactionRow', () => {
  let fixture: ComponentFixture<TransactionRow>;

  const salary: Transaction = {
    id: 1,
    description: 'Salário',
    amount: 6000,
    type: 'credit',
    date: '2026-11-05',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransactionRow],
    }).compileComponents();

    fixture = TestBed.createComponent(TransactionRow);
    fixture.componentRef.setInput('transaction', salary);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('mostra a descrição da transação', () => {
    expect(fixture.nativeElement.textContent).toContain('Salário');
  });
});