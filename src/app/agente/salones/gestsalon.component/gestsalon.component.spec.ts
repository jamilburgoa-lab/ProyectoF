import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestsalonComponent } from './gestsalon.component';

describe('GestsalonComponent', () => {
  let component: GestsalonComponent;
  let fixture: ComponentFixture<GestsalonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestsalonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestsalonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
