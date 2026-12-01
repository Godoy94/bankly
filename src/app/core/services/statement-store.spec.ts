import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { StatementStore } from './statement-store';

describe('StatementStore', () => {
  let store: StatementStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    store = TestBed.inject(StatementStore);
  });

  it('começa com o filtro "all"', async () => {
    expect(await firstValueFrom(store.filter$)).toBe('all');
  });

  it('emite o novo filtro depois de setFilter', async () => {
    store.setFilter('credit');
    expect(await firstValueFrom(store.filter$)).toBe('credit');
  });
});