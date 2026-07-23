import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllDepartments } from './all-departments';

describe('AllDepartments', () => {
  let component: AllDepartments;
  let fixture: ComponentFixture<AllDepartments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllDepartments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllDepartments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
