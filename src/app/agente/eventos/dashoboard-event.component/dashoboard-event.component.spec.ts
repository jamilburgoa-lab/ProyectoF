import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashoboardEventComponent } from './dashoboard-event.component';

describe('DashoboardEventComponent', () => {
  let component: DashoboardEventComponent;
  let fixture: ComponentFixture<DashoboardEventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashoboardEventComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashoboardEventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
