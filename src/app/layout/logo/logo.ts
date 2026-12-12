import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="logo" [class.logo--light]="light()">
      <img class="logo__badge" src="/nexora-logo.png" alt="Nexora" width="32" height="32" />
      <span class="logo__word">Nex<span class="logo__x">o</span>ra</span>
    </span>
  `,
  styles: `
    .logo { display: inline-flex; align-items: center; gap: 9px; }
    .logo__badge {
      flex: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
    }
    .logo__word {
      font-family: var(--font-en);
      font-weight: 800;
      font-size: 18px;
      letter-spacing: -0.01em;
      color: var(--c-ink);
    }
    .logo__x { color: var(--c-accent); }
    .logo--light .logo__word { color: #fff; }
  `,
})
export class Logo {
  readonly light = input(false);
}
