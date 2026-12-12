import { DOCUMENT, Injectable, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type Lang = 'ar' | 'en';

export const SUPPORTED_LANGS: Lang[] = ['ar', 'en'];
export const DEFAULT_LANG: Lang = 'ar';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);

  /** Current active language, readable across components. */
  readonly current = signal<Lang>(DEFAULT_LANG);

  /** Text direction for the current language. */
  dir(): 'rtl' | 'ltr' {
    return this.current() === 'ar' ? 'rtl' : 'ltr';
  }

  isSupported(value: string | null | undefined): value is Lang {
    return !!value && (SUPPORTED_LANGS as string[]).includes(value);
  }

  /** The counterpart language (used by the toggle). */
  other(): Lang {
    return this.current() === 'ar' ? 'en' : 'ar';
  }

  /**
   * Apply a language: update ngx-translate, the signal, and the <html>
   * lang/dir attributes. Runs on server and browser so prerendered HTML
   * carries the correct direction.
   */
  use(lang: Lang): void {
    this.translate.use(lang);
    this.current.set(lang);

    const html = this.document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }
}
