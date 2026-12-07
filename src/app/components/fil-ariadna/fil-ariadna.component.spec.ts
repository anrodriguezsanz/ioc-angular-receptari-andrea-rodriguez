import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FilAriadnaComponent } from './fil-ariadna.component';

describe('FilAriadnaComponent', () => {
  let component: FilAriadnaComponent;
  let fixture: ComponentFixture<FilAriadnaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilAriadnaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FilAriadnaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
