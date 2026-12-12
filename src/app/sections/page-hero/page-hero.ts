import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/** Compact header band used at the top of inner pages. */
@Component({
  selector: 'app-page-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe],
  template: `
    <section class="page-hero">
      <div class="container page-hero__inner">
        <span class="eyebrow">{{ eyebrow() | translate }}</span>
        <h1 class="page-hero__title">{{ title() | translate }}</h1>
        <p class="page-hero__lead">{{ lead() | translate }}</p>
      </div>
    </section>
  `,
  styleUrl: './page-hero.scss',
})
export class PageHero {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly lead = input.required<string>();
}
