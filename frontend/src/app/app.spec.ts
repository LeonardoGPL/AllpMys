import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges(); // Importante para o Angular processar o HTML
    const compiled = fixture.nativeElement as HTMLElement;
    // Mude de 'Hello, frontend' para 'EventMaster' (ou o que estiver no seu h1)
    expect(compiled.querySelector('h1')?.textContent).toContain('Allpmys');
  });
});
