import { RenderMode, ServerRoute } from '@angular/ssr';

import { PROJECTS, SERVICE_PAGES } from './core/data/site-data';

/** Every localized page is prerendered for both languages. */
const bothLangs = async () => [{ lang: 'ar' }, { lang: 'en' }];

/** Every project that owns a detail page, in both languages. */
const projectSlugs = async () =>
  ['ar', 'en'].flatMap((lang) =>
    PROJECTS.filter((p) => p.slug).map((p) => ({ lang, slug: p.slug as string })),
  );

const servicePageSlugs = async () =>
  ['ar', 'en'].flatMap((lang) => SERVICE_PAGES.map((p) => ({ lang, slug: p.slug })));

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: ':lang', renderMode: RenderMode.Prerender, getPrerenderParams: bothLangs },
  { path: ':lang/services', renderMode: RenderMode.Prerender, getPrerenderParams: bothLangs },
  { path: ':lang/services/care', renderMode: RenderMode.Prerender, getPrerenderParams: bothLangs },
  { path: ':lang/services/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: servicePageSlugs },
  { path: ':lang/projects', renderMode: RenderMode.Prerender, getPrerenderParams: bothLangs },
  { path: ':lang/projects/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: projectSlugs },
  { path: ':lang/about', renderMode: RenderMode.Prerender, getPrerenderParams: bothLangs },
  { path: ':lang/contact', renderMode: RenderMode.Prerender, getPrerenderParams: bothLangs },
  { path: '**', renderMode: RenderMode.Server },
];
