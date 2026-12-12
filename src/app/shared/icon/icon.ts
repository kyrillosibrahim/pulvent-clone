import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { IconName } from '../../core/data/site-data';

/**
 * Lightweight inline-SVG icon set (lucide-style, 24×24, stroke = currentColor).
 * Keeps the bundle free of an icon-font dependency.
 */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (solid()) {
      <svg
        [attr.width]="size()"
        [attr.height]="size()"
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke="none"
        aria-hidden="true"
      >
        @switch (name()) {
          @case ('google-play') { <path d="M3.6 2.3a1 1 0 0 0-.5.9v17.6a1 1 0 0 0 .5.9l9.6-9.7-9.6-9.7Zm10.8 8.5 2.6-2.6-9.9-5.6a1 1 0 0 0-.4-.1l7.7 8.3Zm0 2.4-7.7 8.3a1 1 0 0 0 .4-.1l9.9-5.6-2.6-2.6Zm3.8-1.2 2.8-1.6a1 1 0 0 0 0-1.8l-.1-.1-2.5-1.4-2.9 2.9 2.7 2Z" /> }
          @case ('apple') { <path d="M16.2 12.7c0-2.2 1.8-3.3 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.7.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.5 0-2.8.8-3.6 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.6.7 2.8.7c1.1 0 1.9-1 2.6-2.1.8-1.2 1.2-2.3 1.2-2.4-.1 0-2.2-.9-2.2-3.3ZM14 6.3c.6-.7 1-1.7.9-2.7-.9 0-2 .6-2.6 1.3-.6.6-1 1.6-.9 2.6 1 .1 2-.5 2.6-1.2Z" /> }
          @case ('whatsapp') { <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1s-.6.8-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.4 0-.5s-.6-1.4-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.1s.9 2.5 1.1 2.6c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3Z" /> }
          @case ('telegram') { <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 6.9-1.6 7.4c-.1.5-.4.7-.9.4l-2.4-1.8-1.2 1.1c-.1.1-.2.2-.5.2l.2-2.5 4.5-4c.2-.2 0-.3-.3-.1l-5.5 3.5-2.4-.7c-.5-.2-.5-.5.1-.8l9.4-3.6c.4-.2.8.1.6.9Z" /> }
          @case ('x') { <path d="M17.5 3h3l-6.6 7.5L21.7 21h-6l-4.7-6.2L5.6 21h-3l7-8L2.6 3h6.2l4.3 5.7L17.5 3Zm-1 16.2h1.6L7.6 4.7H5.8l10.7 14.5Z" /> }
          @case ('facebook') { <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z" /> }
        }
      </svg>
    } @else {
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      @switch (name()) {
        @case ('home') { <path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10" /><path d="M9 20v-6h6v6" /> }
        @case ('grid') { <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /> }
        @case ('code') { <path d="m8 16-4-4 4-4" /><path d="m16 8 4 4-4 4" /><path d="m14 4-4 16" /> }
        @case ('server') { <rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.5h.01M7 16.5h.01" /> }
        @case ('megaphone') { <path d="M3 11v2a1 1 0 0 0 1 1h2l4 4V6L6 10H4a1 1 0 0 0-1 1Z" /><path d="M10 6l9-3v18l-9-3" /><path d="M18 9a3 3 0 0 1 0 6" /> }
        @case ('chart') { <path d="M3 3v18h18" /><rect x="7" y="11" width="3" height="6" rx="1" /><rect x="13" y="7" width="3" height="10" rx="1" /> }
        @case ('palette') { <circle cx="13.5" cy="6.5" r="1.3" /><circle cx="17.5" cy="10.5" r="1.3" /><circle cx="8.5" cy="7.5" r="1.3" /><circle cx="6.5" cy="12.5" r="1.3" /><path d="M12 2a10 10 0 1 0 0 20 2 2 0 0 0 2-2c0-1.5-1-2-1-3s1-2 2-2h1a4 4 0 0 0 4-4c0-5-4-9-9-9Z" /> }
        @case ('compass') { <circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /> }
        @case ('devices') { <rect x="2" y="4" width="14" height="10" rx="2" /><path d="M2 18h11" /><rect x="16" y="9" width="6" height="11" rx="1.5" /> }
        @case ('automation') { <circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /> }
        @case ('target') { <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.3" /> }
        @case ('cloud') { <path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9.5a3.5 3.5 0 0 1-1 6.9Z" /> }
        @case ('database') { <ellipse cx="12" cy="5.5" rx="7" ry="3" /><path d="M5 5.5v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" /><path d="M5 11.5v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" /> }
        @case ('spark') { <path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><path d="M12 8a4 4 0 0 0 4 4 4 4 0 0 0-4 4 4 4 0 0 0-4-4 4 4 0 0 0 4-4Z" /> }
        @case ('gauge') { <path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 15 4-5" /><circle cx="12" cy="15" r="1.2" /> }
        @case ('handshake') { <path d="m11 12 2 2 4-4" /><path d="M3 10l4-4 4 3 3-1 6 5-3 4-4-3" /><path d="m11 15-2 2-3-3" /> }
        @case ('check') { <path d="m5 12.5 4.5 4.5L19 7.5" /> }
        @case ('shield') { <path d="M12 3l7 3v5.5c0 4-2.9 7.6-7 9.5-4.1-1.9-7-5.5-7-9.5V6l7-3Z" /><path d="m9 12 2 2 4-4" /> }
        @case ('globe') { <circle cx="12" cy="12" r="9" /><path d="M3.4 9h17.2M3.4 15h17.2" /><path d="M12 3c2.4 2.4 3.6 5.4 3.6 9s-1.2 6.6-3.6 9c-2.4-2.4-3.6-5.4-3.6-9S9.6 5.4 12 3Z" /> }
        @case ('calendar') { <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /> }
        @case ('link') { <path d="M10 13a4 4 0 0 0 5.7.4l3-3a4 4 0 0 0-5.7-5.7l-1.7 1.7" /><path d="M14 11a4 4 0 0 0-5.7-.4l-3 3a4 4 0 0 0 5.7 5.7l1.7-1.7" /> }
        @case ('share') { <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.6 6.8-4M8.6 13.4l6.8 4" /> }
        @case ('copy') { <rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" /> }
        @case ('chevron') { <path d="m9 6 6 6-6 6" /> }
        @case ('tag') { <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0l-7.2-7.2a2 2 0 0 1-.6-1.4V4a1 1 0 0 1 1-1h8a2 2 0 0 1 1.4.6l7.4 7.4a2 2 0 0 1 0 2.8Z" /><path d="M7.5 7.5h.01" /> }
      }
    </svg>
    }
  `,
  styles: `:host { display: inline-flex; }`,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(24);
  /** Brand marks are filled glyphs; UI icons are stroked. */
  readonly solid = input(false);
}
