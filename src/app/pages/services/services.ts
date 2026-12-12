import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageHero } from '../../sections/page-hero/page-hero';
import { ServicesOverview } from '../../sections/services-overview/services-overview';
import { CtaBand } from '../../sections/cta-band/cta-band';

@Component({
  selector: 'app-services',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHero, ServicesOverview, CtaBand],
  template: `
    <app-page-hero eyebrow="services.badge" title="services.title" lead="services.lead" />
    <app-services-overview [showHeader]="false" />
    <app-cta-band />
  `,
})
export class Services {}
