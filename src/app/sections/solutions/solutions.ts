import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  viewChildren,
  ElementRef,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { CONTACT, SOLUTIONS } from '../../core/data/site-data';
import { LanguageService } from '../../core/i18n/language.service';
import { Icon } from '../../shared/icon/icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-solutions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, TranslatePipe, Icon, RevealDirective],
  templateUrl: './solutions.html',
  styleUrl: './solutions.scss',
})
export class Solutions {
  private readonly language = inject(LanguageService);
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  readonly showHeader = input(true);
  readonly items = SOLUTIONS;
  readonly whatsapp = CONTACT.whatsapp;
  readonly contactLink = computed(() => ['/', this.language.current(), 'contact']);

  readonly selected = signal(0);

  select(index: number): void {
    this.selected.set(index);
  }

  /** Arrow keys walk the tablist; in Arabic the visual order is reversed. */
  onKeydown(event: KeyboardEvent, index: number): void {
    const rtl = this.language.current() === 'ar';
    const last = this.items.length - 1;
    let next: number;

    switch (event.key) {
      case 'ArrowRight':
        next = rtl ? index - 1 : index + 1;
        break;
      case 'ArrowLeft':
        next = rtl ? index + 1 : index - 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    const target = next < 0 ? last : next > last ? 0 : next;
    this.selected.set(target);
    this.tabs()[target]?.nativeElement.focus();
  }
}
