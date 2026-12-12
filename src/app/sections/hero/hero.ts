import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../core/i18n/language.service';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, TranslatePipe, Icon],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  private readonly language = inject(LanguageService);
  readonly lang = this.language.current;

  readonly contactLink = computed(() => ['/', this.lang(), 'contact']);
  readonly projectsLink = computed(() => ['/', this.lang(), 'projects']);
}
