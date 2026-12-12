import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageHero } from '../../sections/page-hero/page-hero';
import { AboutStory } from '../../sections/about-story/about-story';
import { AboutPillars } from '../../sections/about-pillars/about-pillars';
import { CtaBand } from '../../sections/cta-band/cta-band';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHero, AboutStory, AboutPillars, CtaBand],
  template: `
    <app-page-hero eyebrow="about.badge" title="about.title" lead="about.lead" />
    <app-about-story />
    <app-about-pillars [showHeader]="false" />
    <app-cta-band />
  `,
})
export class About {}
