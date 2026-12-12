import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { PILLARS } from '../../core/data/site-data';
import { Icon } from '../../shared/icon/icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about-pillars',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, Icon, RevealDirective],
  templateUrl: './about-pillars.html',
  styleUrl: './about-pillars.scss',
})
export class AboutPillars {
  readonly showHeader = input(true);
  readonly pillars = PILLARS;
}
