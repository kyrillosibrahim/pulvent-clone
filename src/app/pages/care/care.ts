import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import {
  CARE_FAQ,
  CARE_PERKS,
  CARE_PLANS,
  CARE_REASONS,
  IconName,
} from '../../core/data/site-data';
import { LanguageService } from '../../core/i18n/language.service';
import { CtaBand } from '../../sections/cta-band/cta-band';
import { PageHero } from '../../sections/page-hero/page-hero';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-care',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecimalPipe, RouterLink, TranslatePipe, CtaBand, PageHero, Icon],
  templateUrl: './care.html',
  styleUrl: './care.scss',
})
export class Care {
  private readonly language = inject(LanguageService);

  readonly plans = CARE_PLANS;
  readonly reasons = CARE_REASONS;
  readonly perks = CARE_PERKS;
  readonly faq = CARE_FAQ;
  readonly perkIcons: readonly IconName[] = ['chart', 'calendar', 'tag', 'spark'];
  readonly contactLink = computed(() => ['/', this.language.current(), 'contact']);
  readonly openFaq = signal<string | null>(null);

  toggleFaq(key: string): void {
    this.openFaq.update((openKey) => openKey === key ? null : key);
  }
}
