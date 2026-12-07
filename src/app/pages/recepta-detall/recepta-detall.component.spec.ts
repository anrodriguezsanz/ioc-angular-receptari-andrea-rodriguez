import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ReceptaDetallComponent } from './recepta-detall.component';

describe('ReceptaDetallComponent', () => {
  let component: ReceptaDetallComponent;
  let fixture: ComponentFixture<ReceptaDetallComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReceptaDetallComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ReceptaDetallComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
