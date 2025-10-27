import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashcontrolComponent } from './dashcontrol.component';

describe('DashcontrolComponent', () => {
  let component: DashcontrolComponent;
  let fixture: ComponentFixture<DashcontrolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashcontrolComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashcontrolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
