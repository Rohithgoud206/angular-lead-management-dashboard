import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ESales } from './e-sales';

describe('ESales', () => {
  let component: ESales;
  let fixture: ComponentFixture<ESales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ESales]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ESales);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
