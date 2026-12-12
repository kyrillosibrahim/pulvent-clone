import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';

import ar from '../../../assets/i18n/ar.json';
import en from '../../../assets/i18n/en.json';

/**
 * Loads translations from statically-imported JSON.
 *
 * Bundling the dictionaries (instead of fetching them over HTTP) keeps SSR and
 * prerendering deterministic — no network, no TransferState wiring, no
 * ETIMEDOUT during build. The whole site is two small language files.
 */
const DICTIONARIES: Record<string, TranslationObject> = {
  ar: ar as unknown as TranslationObject,
  en: en as unknown as TranslationObject,
};

export class StaticTranslateLoader implements TranslateLoader {
  getTranslation(lang: string): Observable<TranslationObject> {
    return of(DICTIONARIES[lang] ?? DICTIONARIES['ar']);
  }
}
