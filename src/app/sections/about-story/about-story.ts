import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { STATS, TECH_STACK } from '../../core/data/site-data';
import { CountUpDirective } from '../../shared/directives/count-up.directive';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about-story',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, CountUpDirective, RevealDirective],
  templateUrl: './about-story.html',
  styleUrl: './about-story.scss',
})
export class AboutStory {
  readonly stats = STATS;
  readonly tech = TECH_STACK;
}
