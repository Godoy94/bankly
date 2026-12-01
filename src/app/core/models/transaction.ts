export interface Transaction {
    id: number;
    description: string;
    amount: number;
    type: 'credit' | 'debit';
    date: string;
  }