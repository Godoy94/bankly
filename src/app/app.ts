import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header/header';
import { LESSONS } from './lessons';
import { Lesson } from './shared/lesson/lesson';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Lesson],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('bankly');
  lessons = LESSONS;
}