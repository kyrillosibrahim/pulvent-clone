import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { CONTACT, servicePageBySlug } from '../../core/data/site-data';
import { LanguageService } from '../../core/i18n/language.service';
import { PageHero } from '../../sections/page-hero/page-hero';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-service-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecimalPipe, RouterLink, TranslatePipe, PageHero, Icon],
  templateUrl: './service-detail.html',
  styleUrl: './service-detail.scss',
})
export class ServiceDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly language = inject(LanguageService);

  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly lang = this.language.current;
  readonly slug = computed(() => this.params().get('slug') ?? '');
  readonly page = computed(() => servicePageBySlug(this.slug()));
  readonly base = computed(() => `servicePages.${this.slug()}`);
  readonly contactLink = computed(() => ['/', this.lang(), 'contact']);
  readonly whatsapp = CONTACT.whatsapp;
  readonly openFaq = signal<string | null>(null);

  constructor() {
    // An unknown slug is prerendered as a Server route; send it back to the list.
    if (!this.page()) {
      void this.router.navigate(['/', this.lang(), 'services']);
    }
  }

  toggleFaq(key: string): void {
    this.openFaq.update((openKey) => openKey === key ? null : key);
  }
}
