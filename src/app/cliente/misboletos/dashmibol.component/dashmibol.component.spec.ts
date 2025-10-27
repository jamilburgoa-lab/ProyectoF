import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashmibolComponent } from './dashmibol.component';

describe('DashmibolComponent', () => {
  let component: DashmibolComponent;
  let fixture: ComponentFixture<DashmibolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashmibolComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashmibolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
