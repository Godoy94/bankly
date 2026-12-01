import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Transaction } from '../../../core/models/transaction';

@Component({
  selector: 'app-transaction-row',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './transaction-row.html',
  styleUrl: './transaction-row.scss',
})
export class TransactionRow {
  transaction = input.required<Transaction>();
}