import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DmLeads } from './dm-leads';

describe('DmLeads', () => {
  let component: DmLeads;
  let fixture: ComponentFixture<DmLeads>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DmLeads]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DmLeads);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
