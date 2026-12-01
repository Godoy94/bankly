import { Component } from '@angular/core';

@Component({
  selector: 'app-cards',
  template: `
    <section class="cards">
      <h2 class="cards__title">Cartões</h2>
      <p class="cards__text">
        Esta tela vem de outro app, o remote <strong>cartoes</strong>, que roda na porta 4201.
      </p>
      <div class="cards__item">
        <span>Bankly Platinum</span>
        <strong>•••• 4242</strong>
      </div>
    </section>
  `,
  styles: `
    .cards {
      background: #fff;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }
    .cards__title {
      margin: 0 0 8px;
      color: #6d28d9;
    }
    .cards__text {
      margin: 0 0 16px;
      color: #6b7280;
    }
    .cards__item {
      display: flex;
      justify-content: space-between;
      padding: 16px;
      border-radius: 12px;
      color: #fff;
      background: linear-gradient(135deg, #6d28d9, #5b21b6);
    }
  `,
})
export class Cards {}