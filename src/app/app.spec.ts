import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { LESSONS } from './lessons';

describe('App', () => {
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('mostra o cabeçalho', () => {
    expect(fixture.nativeElement.querySelector('app-header')).not.toBeNull();
  });

  it('mostra um card para cada lição', () => {
    const cards = fixture.nativeElement.querySelectorAll('app-lesson');
    expect(cards.length).toBe(LESSONS.length);
  });
});