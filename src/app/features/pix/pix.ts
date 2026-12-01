import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-pix',
  imports: [ReactiveFormsModule],
  templateUrl: './pix.html',
  styleUrl: './pix.scss',
})
export class Pix {
  private fb = inject(NonNullableFormBuilder);

  form = this.fb.group({
    key: ['', [Validators.required, Validators.minLength(5)]],
    amount: [0, [Validators.required, Validators.min(0.01)]],
    description: ['', [Validators.maxLength(60)]],
  });

  result = signal('');

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { key, amount } = this.form.getRawValue();
    this.result.set(`Pix de R$ ${amount.toFixed(2)} enviado para ${key}`);
    this.form.reset();
  }
}