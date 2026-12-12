import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';

import { DEFAULT_LANG, Lang, LanguageService } from './language.service';

/**
 * Reads the `:lang` route segment, applies it, and returns it.
 * Unsupported values fall back to the default language.
 */
export const languageResolver: ResolveFn<Lang> = (route) => {
  const languageService = inject(LanguageService);
  const router = inject(Router);

  const raw = route.paramMap.get('lang');

  if (!languageService.isSupported(raw)) {
    // Rewrite the URL onto the default language, preserving the sub-path.
    const rest = route.url.slice(1).map((s) => s.path);
    router.navigate(['/', DEFAULT_LANG, ...rest]);
    languageService.use(DEFAULT_LANG);
    return DEFAULT_LANG;
  }

  languageService.use(raw);
  return raw;
};
