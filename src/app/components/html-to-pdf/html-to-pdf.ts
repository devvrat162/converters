import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-html-to-pdf',
  template: `<p>HTML to PDF converter is coming soon!</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HtmlToPdfComponent {}
