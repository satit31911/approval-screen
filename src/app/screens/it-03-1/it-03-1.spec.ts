import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IT031 } from './it-03-1';

describe('IT031', () => {
  let component: IT031;
  let fixture: ComponentFixture<IT031>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IT031]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IT031);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
