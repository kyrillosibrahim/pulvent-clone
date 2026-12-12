import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../core/i18n/language.service';
import { projectBySlug, projectDetailBySlug } from '../../core/data/site-data';
import { CtaBand } from '../../sections/cta-band/cta-band';
import { Icon } from '../../shared/icon/icon';

/** Canonical origin — `location` is unavailable while prerendering. */
const SITE_ORIGIN = 'https://nexora-eg.vercel.app';

@Component({
  selector: 'app-project-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, TranslatePipe, CtaBand, Icon],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly language = inject(LanguageService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly lang = this.language.current;
  readonly slug = computed(() => this.params().get('slug') ?? '');

  readonly project = computed(() => projectBySlug(this.slug()));
  readonly detail = computed(() => projectDetailBySlug(this.slug()));

  readonly homeLink = computed(() => ['/', this.lang()]);
  readonly projectsLink = computed(() => ['/', this.lang(), 'projects']);

  readonly shareUrl = computed(() => `${SITE_ORIGIN}/${this.lang()}/projects/${this.slug()}`);
  readonly copied = signal(false);

  readonly active = signal(0);

  constructor() {
    // An unknown slug is prerendered as a Server route; send it back to the list.
    if (!this.detail()) {
      void this.router.navigate(['/', this.lang(), 'projects']);
    }
  }

  readonly shareLinks = computed(() => {
    const url = encodeURIComponent(this.shareUrl());
    return {
      whatsapp: `https://wa.me/?text=${url}`,
      telegram: `https://t.me/share/url?url=${url}`,
      x: `https://twitter.com/intent/tweet?url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    };
  });

  /**
   * Steps the gallery. No RTL mirroring here: the buttons are placed with
   * logical properties, so Arabic already swaps which side each one sits on.
   */
  step(direction: 1 | -1): void {
    const detail = this.detail();
    if (!detail) return;

    const count = detail.gallery.length;
    this.active.set((this.active() + direction + count) % count);
  }

  show(index: number): void {
    this.active.set(index);
  }

  async copyLink(): Promise<void> {
    if (!this.isBrowser || !navigator.clipboard) return;

    try {
      await navigator.clipboard.writeText(this.shareUrl());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      // Clipboard permission denied — nothing useful to show the user.
    }
  }
}
