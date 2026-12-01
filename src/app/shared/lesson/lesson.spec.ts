import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Lesson } from './lesson';

describe('Lesson', () => {
  let fixture: ComponentFixture<Lesson>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lesson],
    }).compileComponents();

    fixture = TestBed.createComponent(Lesson);
    fixture.componentRef.setInput('heading', 'Lição de teste');
    fixture.componentRef.setInput('what', 'O que é');
    fixture.componentRef.setInput('why', 'Por que usar');
    fixture.componentRef.setInput('usage', 'Como foi usado');
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('mostra o título da lição', () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Lição de teste');
  });

  it('não mostra o bloco de código quando não há code', () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('pre')).toBeNull();
  });

  it('mostra o bloco de código quando há code', () => {
    fixture.componentRef.setInput('code', 'const a = 1;');
    fixture.detectChanges();

    const pre = fixture.nativeElement.querySelector('pre');
    expect(pre.textContent).toContain('const a = 1;');
  });
});