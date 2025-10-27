import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormagreMessillasComponent } from './formagre-messillas.component';

describe('FormagreMessillasComponent', () => {
  let component: FormagreMessillasComponent;
  let fixture: ComponentFixture<FormagreMessillasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormagreMessillasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormagreMessillasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
