import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashpubliComponent } from './dashpubli.component';

describe('DashpubliComponent', () => {
  let component: DashpubliComponent;
  let fixture: ComponentFixture<DashpubliComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashpubliComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashpubliComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
