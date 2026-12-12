import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { SERVICES } from '../../core/data/site-data';
import { Icon } from '../../shared/icon/icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-services-overview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, Icon, RevealDirective],
  templateUrl: './services-overview.html',
  styleUrl: './services-overview.scss',
})
export class ServicesOverview {
  /** Hide the section heading when embedded under a page that already has one. */
  readonly showHeader = input(true);

  readonly services = SERVICES;
}
