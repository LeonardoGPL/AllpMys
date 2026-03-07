import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParticipanteDashboardComponent } from './participante-dashboard';

describe('ParticipanteDashboardComponent', () => {
  let component: ParticipanteDashboardComponent;
  let fixture: ComponentFixture<ParticipanteDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParticipanteDashboardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ParticipanteDashboardComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
