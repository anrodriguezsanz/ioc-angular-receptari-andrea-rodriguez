import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NovaReceptaPaginaComponent } from './nova-recepta-pagina.component';

describe('NovaReceptaPaginaComponent', () => {
  let component: NovaReceptaPaginaComponent;
  let fixture: ComponentFixture<NovaReceptaPaginaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovaReceptaPaginaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NovaReceptaPaginaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
