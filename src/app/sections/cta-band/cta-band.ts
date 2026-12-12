import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../core/i18n/language.service';

@Component({
  selector: 'app-cta-band',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, TranslatePipe],
  template: `
    <section class="section cta">
      <div class="container">
        <div class="cta__panel grid-bg">
          <div class="cta__glow" aria-hidden="true"></div>
          <div class="cta__content">
            <h2 class="cta__title">{{ 'cta.title' | translate }}</h2>
            <p class="cta__lead">{{ 'cta.lead' | translate }}</p>
            <a class="btn btn--primary cta__btn" [routerLink]="contactLink()">
              {{ 'cta.button' | translate }}
              <svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './cta-band.scss',
})
export class CtaBand {
  private readonly language = inject(LanguageService);
  readonly contactLink = computed(() => ['/', this.language.current(), 'contact']);
}
