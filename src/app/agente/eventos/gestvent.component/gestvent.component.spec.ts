import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestventComponent } from './gestvent.component';

describe('GestventComponent', () => {
  let component: GestventComponent;
  let fixture: ComponentFixture<GestventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestventComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
