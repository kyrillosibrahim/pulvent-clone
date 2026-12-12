import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { Lang, LanguageService, SUPPORTED_LANGS } from '../../core/i18n/language.service';

/**
 * Switches to the other language while staying on the equivalent page,
 * e.g. /ar/services → /en/services.
 */
@Component({
  selector: 'app-language-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe],
  template: `
    <button class="lang-toggle" type="button" (click)="switch()" [attr.aria-label]="'nav.lang' | translate">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
      </svg>
      <span>{{ 'nav.lang' | translate }}</span>
    </button>
  `,
  styleUrl: './language-toggle.scss',
})
export class LanguageToggle {
  private readonly language = inject(LanguageService);
  private readonly router = inject(Router);

  switch(): void {
    const next: Lang = this.language.other();
    const segments = this.router.url.split('?')[0].split('#')[0].split('/').filter(Boolean);

    if (segments.length && (SUPPORTED_LANGS as string[]).includes(segments[0])) {
      segments[0] = next;
    } else {
      segments.unshift(next);
    }
    this.router.navigate(['/', ...segments]);
  }
}
