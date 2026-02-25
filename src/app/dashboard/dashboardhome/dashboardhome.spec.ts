import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardHome } from './dashboardhome';

describe('DashboardHome', () => {

  let component: DashboardHome;
  let fixture: ComponentFixture<DashboardHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardHome]  // standalone component
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});