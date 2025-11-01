import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-ppt-to-pdf',
  template: `<p>PowerPoint to PDF converter is coming soon!</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PowerpointToPdfComponent {}
