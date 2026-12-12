import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../core/i18n/language.service';
import { CONTACT, SERVICES } from '../../core/data/site-data';
import { Logo } from '../logo/logo';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, TranslatePipe, Logo],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  private readonly language = inject(LanguageService);

  readonly lang = this.language.current;
  readonly contact = CONTACT;
  readonly services = SERVICES;
  readonly year = 2026;

  readonly pages = computed(() => {
    const l = this.lang();
    return [
      { key: 'nav.services', path: ['/', l, 'services'] },
      { key: 'nav.projects', path: ['/', l, 'projects'] },
      { key: 'nav.about', path: ['/', l, 'about'] },
      { key: 'nav.contact', path: ['/', l, 'contact'] },
    ];
  });

  readonly servicesLink = computed(() => ['/', this.lang(), 'services']);

  readonly socials = [
    { label: 'Instagram', url: CONTACT.instagram, path: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5-2.5h.01M4 7.5A3.5 3.5 0 0 1 7.5 4h9A3.5 3.5 0 0 1 20 7.5v9a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 16.5v-9Z' },
    { label: 'Facebook', url: CONTACT.facebook, path: 'M14 8.5V6.9c0-.7.5-.9 .9-.9H16V3h-2.2C11.3 3 11 4.9 11 6.2V8.5H9V11h2v10h3V11h2l.5-2.5H14Z' },
    { label: 'TikTok', url: CONTACT.tiktok, path: 'M15 3c.3 2 1.6 3.6 3.7 3.9v2.7c-1.3 0-2.6-.4-3.7-1.1v5.9A5.4 5.4 0 1 1 9.6 9v2.9a2.6 2.6 0 1 0 2.6 2.6V3H15Z' },
    { label: 'LinkedIn', url: CONTACT.linkedin, path: 'M7 9v10H4V9h3ZM5.5 4a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM20 19h-3v-5.3c0-1.3-.5-2.1-1.6-2.1-.9 0-1.4.6-1.6 1.2-.1.2-.1.5-.1.8V19h-3s.04-9.1 0-10h3v1.4c.4-.6 1.1-1.5 2.7-1.5 2 0 3.5 1.3 3.5 4.1V19Z' },
  ];
}
