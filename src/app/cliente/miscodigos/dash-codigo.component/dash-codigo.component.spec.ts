import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashCodigoComponent } from './dash-codigo.component';

describe('DashCodigoComponent', () => {
  let component: DashCodigoComponent;
  let fixture: ComponentFixture<DashCodigoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashCodigoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashCodigoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
