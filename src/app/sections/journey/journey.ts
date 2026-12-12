import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { JOURNEY_PROMISES, JOURNEY_STEPS } from '../../core/data/site-data';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-journey',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, RevealDirective],
  templateUrl: './journey.html',
  styleUrl: './journey.scss',
})
export class Journey {
  readonly showHeader = input(true);
  readonly steps = JOURNEY_STEPS;
  readonly promises = JOURNEY_PROMISES;
}
