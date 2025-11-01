import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-word-to-pdf',
  template: `<p>Word to PDF converter is coming soon!</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WordToPdfComponent {}
