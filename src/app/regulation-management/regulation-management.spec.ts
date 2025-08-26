import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegulationManagement } from './regulation-management';

describe('RegulationManagement', () => {
  let component: RegulationManagement;
  let fixture: ComponentFixture<RegulationManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegulationManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegulationManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
