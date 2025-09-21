import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatlogueComponent } from './catlogue-component';

describe('CatlogueComponent', () => {
  let component: CatlogueComponent;
  let fixture: ComponentFixture<CatlogueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatlogueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CatlogueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
