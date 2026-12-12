import { ChangeDetectionStrategy, Component } from '@angular/core';

import { CONTACT } from '../../core/data/site-data';

@Component({
  selector: 'app-whatsapp-fab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="fab"
      [href]="whatsapp"
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.16c-.24.68-1.42 1.32-1.95 1.36-.5.05-.97.23-3.27-.68-2.75-1.08-4.5-3.87-4.63-4.05-.14-.18-1.12-1.49-1.12-2.84 0-1.35.71-2.02.96-2.29.25-.27.55-.34.73-.34.18 0 .37 0 .53.01.17.01.4-.06.62.48.24.57.8 1.97.87 2.11.07.14.11.31.02.49-.09.18-.14.29-.27.45-.14.16-.29.36-.41.48-.14.14-.28.29-.12.57.16.27.72 1.19 1.55 1.92 1.07.95 1.97 1.25 2.25 1.39.27.14.43.12.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.22.61-.13.25.09 1.6.75 1.87.89.27.14.46.2.53.32.07.11.07.66-.17 1.34Z"/>
      </svg>
    </a>
  `,
  styles: `
    .fab {
      position: fixed;
      inset-block-end: 22px;
      inset-inline-end: 22px;
      z-index: 90;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      color: #fff;
      background: #25d366;
      box-shadow: 0 12px 30px -8px rgba(37, 211, 102, .7);
      transition: transform .2s ease, box-shadow .2s ease;
    }
    .fab:hover { transform: translateY(-3px) scale(1.05); box-shadow: 0 16px 34px -8px rgba(37, 211, 102, .8); }
    @media (max-width: 640px) {
      .fab { width: 52px; height: 52px; inset-block-end: 16px; inset-inline-end: 16px; }
    }
  `,
})
export class WhatsappFab {
  readonly whatsapp = CONTACT.whatsapp;
}
