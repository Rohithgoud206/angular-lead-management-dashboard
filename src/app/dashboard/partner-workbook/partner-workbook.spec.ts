import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartnerWorkbook } from './partner-workbook';

describe('PartnerWorkbook', () => {
  let component: PartnerWorkbook;
  let fixture: ComponentFixture<PartnerWorkbook>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartnerWorkbook]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PartnerWorkbook);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
