import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { CONTACT } from '../../core/data/site-data';
import { LanguageToggle } from '../language-toggle/language-toggle';
import { Logo } from '../logo/logo';

@Component({
  selector: 'app-topbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, LanguageToggle, Logo],
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss',
})
export class Topbar {
  readonly contact = CONTACT;
  readonly emailHref = `mailto:${CONTACT.email}`;
  readonly phoneHref = `tel:+${CONTACT.phoneRaw}`;
}
