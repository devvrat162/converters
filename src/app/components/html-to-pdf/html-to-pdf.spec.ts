import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HtmlToPdf } from './html-to-pdf';

describe('HtmlToPdf', () => {
  let component: HtmlToPdf;
  let fixture: ComponentFixture<HtmlToPdf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HtmlToPdf]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HtmlToPdf);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
