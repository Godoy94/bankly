import { Component } from '@angular/core';

@Component({
  selector: 'app-cards',
  template: `
    <section class="cards">
      <h2>Cartões</h2>
      <p>Aqui vão ficar seus cartões e a fatura.</p>
    </section>
  `,
  styles: `
    .cards {
      background: #fff;
      border-radius: 12px;
      padding: 24px;
    }
  `,
})
export class Cards {}