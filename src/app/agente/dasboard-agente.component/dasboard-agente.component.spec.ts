import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DasboardAgenteComponent } from './dasboard-agente.component';

describe('DasboardAgenteComponent', () => {
  let component: DasboardAgenteComponent;
  let fixture: ComponentFixture<DasboardAgenteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DasboardAgenteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DasboardAgenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
