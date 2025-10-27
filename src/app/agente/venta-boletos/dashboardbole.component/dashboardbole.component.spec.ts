import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardboleComponent } from './dashboardbole.component';

describe('DashboardboleComponent', () => {
  let component: DashboardboleComponent;
  let fixture: ComponentFixture<DashboardboleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardboleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardboleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
