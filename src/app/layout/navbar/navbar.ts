import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { DecimalPipe, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { filter } from 'rxjs';

import { IconName, SERVICES_MEGA_LINKS } from '../../core/data/site-data';
import { LanguageService } from '../../core/i18n/language.service';
import { Icon } from '../../shared/icon/icon';

interface NavLink {
  key: string;
  path: string[];
  exact: boolean;
  icon: IconName;
  mega?: boolean;
}

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecimalPipe, RouterLink, RouterLinkActive, TranslatePipe, Icon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private readonly language = inject(LanguageService);
  private readonly router = inject(Router);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly lang = this.language.current;
  readonly menuOpen = signal(false);
  readonly megaOpen = signal(false);
  readonly scrolled = signal(false);
  readonly megaLinks = SERVICES_MEGA_LINKS;

  readonly links = computed<NavLink[]>(() => {
    const l = this.lang();
    return [
      { key: 'nav.home', path: ['/', l], exact: true, icon: 'home' },
      {
        key: 'nav.services',
        path: ['/', l, 'services'],
        exact: false,
        icon: 'spark',
        mega: true,
      },
      { key: 'nav.projects', path: ['/', l, 'projects'], exact: false, icon: 'grid' },
      { key: 'nav.about', path: ['/', l, 'about'], exact: false, icon: 'handshake' },
      { key: 'nav.contact', path: ['/', l, 'contact'], exact: false, icon: 'megaphone' },
    ];
  });

  readonly contactLink = computed(() => ['/', this.lang(), 'contact']);
  readonly servicesLink = computed(() => ['/', this.lang(), 'services']);
  readonly projectsLink = computed(() => ['/', this.lang(), 'projects']);

  constructor() {
    // Close menus on every navigation.
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        this.menuOpen.set(false);
        this.megaOpen.set(false);
      });

    if (this.isBrowser) {
      const onScroll = () => this.scrolled.set(window.scrollY > 12);
      const onKeydown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') this.closeMega();
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('keydown', onKeydown);
      onScroll();
    }
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  toggleMega(): void {
    this.megaOpen.update((v) => !v);
  }

  openMega(): void {
    this.megaOpen.set(true);
  }

  closeMega(): void {
    this.megaOpen.set(false);
  }
}
