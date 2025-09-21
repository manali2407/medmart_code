import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrustBarComponent } from './trust-bar-component';

describe('TrustBarComponent', () => {
  let component: TrustBarComponent;
  let fixture: ComponentFixture<TrustBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrustBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrustBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
