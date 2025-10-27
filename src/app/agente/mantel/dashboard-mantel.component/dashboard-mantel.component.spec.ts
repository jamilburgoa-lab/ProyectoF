import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardMantelComponent } from './dashboard-mantel.component';

describe('DashboardMantelComponent', () => {
  let component: DashboardMantelComponent;
  let fixture: ComponentFixture<DashboardMantelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardMantelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardMantelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
