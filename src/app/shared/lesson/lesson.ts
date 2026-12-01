import { Component, input } from '@angular/core';

@Component({
  selector: 'app-lesson',
  templateUrl: './lesson.html',
  styleUrl: './lesson.scss',
})
export class Lesson {
  heading = input.required<string>();
  what = input.required<string>();
  why = input.required<string>();
  usage = input.required<string>();
  code = input<string>('');
}