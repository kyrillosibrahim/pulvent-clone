import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { CASE_STUDIES } from '../../core/data/site-data';
import { CountUpDirective } from '../../shared/directives/count-up.directive';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-results',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, CountUpDirective, RevealDirective],
  templateUrl: './results.html',
  styleUrl: './results.scss',
})
export class Results {
  readonly studies = CASE_STUDIES;
}
