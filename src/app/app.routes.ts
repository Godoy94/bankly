import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'extrato' },
  {
    path: 'extrato',
    loadComponent: () => import('./features/statement/statement').then((m) => m.Statement),
  },
  {
    path: 'pix',
    canActivate: [authGuard],
    loadComponent: () => import('./features/pix/pix').then((m) => m.Pix),
  },
  {
    path: 'cartoes',
    canActivate: [authGuard],
    loadComponent: () => loadRemoteModule('cartoes', './Cards').then(m => m.Cards),
  },
  { path: '**', redirectTo: 'extrato' },
];