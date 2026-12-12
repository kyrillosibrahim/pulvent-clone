import { ChangeDetectionStrategy, Component } from '@angular/core';

import { Hero } from '../../sections/hero/hero';
import { StatsStrip } from '../../sections/stats-strip/stats-strip';
import { Partners } from '../../sections/partners/partners';
import { ServicesOverview } from '../../sections/services-overview/services-overview';
import { Journey } from '../../sections/journey/journey';
import { Solutions } from '../../sections/solutions/solutions';
import { ProjectsGrid } from '../../sections/projects-grid/projects-grid';
import { CtaBand } from '../../sections/cta-band/cta-band';
import { ContactSection } from '../../sections/contact-section/contact-section';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Hero,
    StatsStrip,
    Partners,
    ServicesOverview,
    Journey,
    Solutions,
    ProjectsGrid,
    CtaBand,
    ContactSection,
  ],
  template: `
    <app-hero />
    <app-stats-strip />
    <app-partners />
    <app-services-overview />
    <app-journey />
    <app-solutions />
    <app-projects-grid [limit]="6" [showAllLink]="true" />
    <app-cta-band />
    <app-contact-section />
  `,
})
export class Home {}
