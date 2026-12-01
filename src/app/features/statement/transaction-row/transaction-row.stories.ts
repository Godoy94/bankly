import type { Meta, StoryObj } from '@storybook/angular';
import { TransactionRow } from './transaction-row';

const meta: Meta<TransactionRow> = {
  title: 'Bankly/TransactionRow',
  component: TransactionRow,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<TransactionRow>;

export const Entrada: Story = {
  args: {
    transaction: {
      id: 1,
      description: 'Salário',
      amount: 5000,
      type: 'credit',
      date: '2026-11-05',
    },
  },
};

export const Saida: Story = {
  args: {
    transaction: {
      id: 2,
      description: 'Aluguel',
      amount: 1800,
      type: 'debit',
      date: '2026-11-06',
    },
  },
};