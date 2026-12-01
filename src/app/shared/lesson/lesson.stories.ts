import type { Meta, StoryObj } from '@storybook/angular';
import { Lesson } from './lesson';

const meta: Meta<Lesson> = {
  title: 'Bankly/Lesson',
  component: Lesson,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<Lesson>;

export const ComCodigo: Story = {
  args: {
    heading: 'Exemplo de lição',
    what: 'O que a técnica é, em uma frase.',
    why: 'Por que ela importa numa vaga bancária.',
    usage: 'Quando e como usar no dia a dia.',
    code: 'const saldo = 100;',
  },
};

export const SemCodigo: Story = {
  args: {
    heading: 'Lição sem código',
    what: 'Aqui o bloco escuro de código não aparece.',
    why: 'O input code é opcional.',
    usage: 'Útil para conceitos que não precisam de exemplo.',
  },
};