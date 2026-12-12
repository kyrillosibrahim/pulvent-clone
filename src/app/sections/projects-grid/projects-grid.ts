import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../core/i18n/language.service';
import { PROJECTS, ProjectItem } from '../../core/data/site-data';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-projects-grid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, RouterLink, TranslatePipe, RevealDirective],
  templateUrl: './projects-grid.html',
  styleUrl: './projects-grid.scss',
})
export class ProjectsGrid {
  private readonly language = inject(LanguageService);

  readonly showHeader = input(true);
  readonly showAllLink = input(false);
  /** Optional cap (used on the homepage). */
  readonly limit = input<number | null>(null);

  readonly lang = this.language.current;
  readonly projectsLink = computed(() => ['/', this.lang(), 'projects']);

  readonly items = computed(() => {
    const max = this.limit();
    return max ? PROJECTS.slice(0, max) : PROJECTS;
  });

  /** Pointless once the grid already shows every project. */
  readonly canShowAll = computed(() => this.showAllLink() && this.items().length < PROJECTS.length);

  /** An under-filled grid is centred instead of stretched across four columns. */
  readonly isSparse = computed(() => this.items().length < 4);

  detailLink(project: ProjectItem): unknown[] {
    return ['/', this.lang(), 'projects', project.slug];
  }
}
