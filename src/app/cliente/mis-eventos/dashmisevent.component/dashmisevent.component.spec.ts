import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashmiseventComponent } from './dashmisevent.component';

describe('DashmiseventComponent', () => {
  let component: DashmiseventComponent;
  let fixture: ComponentFixture<DashmiseventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashmiseventComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashmiseventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
