import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashUsuComponent } from './dash-usu.component';

describe('DashUsuComponent', () => {
  let component: DashUsuComponent;
  let fixture: ComponentFixture<DashUsuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashUsuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashUsuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
