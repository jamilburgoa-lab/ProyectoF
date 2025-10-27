import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DasboardsalonComponent } from './dasboardsalon.component';

describe('DasboardsalonComponent', () => {
  let component: DasboardsalonComponent;
  let fixture: ComponentFixture<DasboardsalonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DasboardsalonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DasboardsalonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
