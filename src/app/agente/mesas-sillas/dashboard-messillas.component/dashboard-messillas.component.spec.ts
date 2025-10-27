import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardMessillasComponent } from './dashboard-messillas.component';

describe('DashboardMessillasComponent', () => {
  let component: DashboardMessillasComponent;
  let fixture: ComponentFixture<DashboardMessillasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardMessillasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardMessillasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
