import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormsalonComponent } from './formsalon.component';

describe('FormsalonComponent', () => {
  let component: FormsalonComponent;
  let fixture: ComponentFixture<FormsalonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsalonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormsalonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
