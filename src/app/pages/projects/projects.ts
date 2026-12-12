import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageHero } from '../../sections/page-hero/page-hero';
import { ProjectsGrid } from '../../sections/projects-grid/projects-grid';
import { Results } from '../../sections/results/results';
import { CtaBand } from '../../sections/cta-band/cta-band';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageHero, ProjectsGrid, Results, CtaBand],
  template: `
    <app-page-hero eyebrow="projects.badge" title="projects.title" lead="projects.lead" />
    <app-projects-grid [showHeader]="false" />
    <app-results />
    <app-cta-band />
  `,
})
export class Projects {}
