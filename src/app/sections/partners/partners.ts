import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../core/i18n/language.service';
import { PARTNERS, Partner } from '../../core/data/site-data';

@Component({
  selector: 'app-partners',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, TranslatePipe],
  template: `
    <section class="partners">
      <div class="container">
        <p class="partners__title">{{ 'partners.title' | translate }}</p>
      </div>
      <div class="partners__marquee">
        <div class="partners__track">
          @for (isDuplicate of sequenceCopies; track isDuplicate) {
            <div class="partners__seq" [attr.aria-hidden]="isDuplicate ? 'true' : null">
              @for (p of seq; track $index) {
                <a
                  class="partners__item"
                  [routerLink]="detailLink(p)"
                  [attr.tabindex]="isDuplicate ? -1 : null"
                >
                  <img
                    class="partners__logo"
                    [src]="p.logo"
                    [alt]="'projects.items.' + p.key + '.name' | translate"
                    width="56"
                    height="56"
                    decoding="async"
                  />
                  <span class="partners__name">{{ 'projects.items.' + p.key + '.name' | translate }}</span>
                </a>
              }
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './partners.scss',
})
export class Partners {
  private readonly language = inject(LanguageService);

  readonly lang = this.language.current;
  readonly sequenceCopies = [false, true];
  /** Repeated enough that a single sequence overflows wide screens, so the
      two identical sequences loop seamlessly by one sequence width. */
  readonly seq = [...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS];

  detailLink(partner: Partner): unknown[] {
    return ['/', this.lang(), 'projects', partner.slug];
  }
}
