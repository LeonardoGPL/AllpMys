import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganizadorDashboard } from './organizador-dashboard';

describe('OrganizadorDashboard', () => {
  let component: OrganizadorDashboard;
  let fixture: ComponentFixture<OrganizadorDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganizadorDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrganizadorDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
