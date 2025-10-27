import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashdevoComponent } from './dashdevo.component';

describe('DashdevoComponent', () => {
  let component: DashdevoComponent;
  let fixture: ComponentFixture<DashdevoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashdevoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashdevoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
