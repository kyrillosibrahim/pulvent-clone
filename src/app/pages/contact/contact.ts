import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageHero } from '../../sections/page-hero/page-hero';
import { ContactSection } from '../../sections/contact-section/contact-section';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHero, ContactSection],
  template: `
    <app-page-hero eyebrow="contact.badge" title="contact.title" lead="contact.lead" />
    <app-contact-section />
  `,
})
export class Contact {}
