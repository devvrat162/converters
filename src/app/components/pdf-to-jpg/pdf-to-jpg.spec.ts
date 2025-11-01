import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PdfToJpg } from './pdf-to-jpg';

describe('PdfToJpg', () => {
  let component: PdfToJpg;
  let fixture: ComponentFixture<PdfToJpg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PdfToJpg]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PdfToJpg);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
