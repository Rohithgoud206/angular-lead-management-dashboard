import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Aggregates } from './aggregates';

describe('Aggregates', () => {
  let component: Aggregates;
  let fixture: ComponentFixture<Aggregates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aggregates]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Aggregates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
