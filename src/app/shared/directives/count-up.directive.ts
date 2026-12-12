import {
  AfterViewInit,
  Directive,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
  input,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Counts up from 0 to a target when the element scrolls into view.
 * SSR-safe: the server renders the final value (so prerendered HTML and
 * no-JS visitors always see the real number — unlike the "+0" placeholders
 * on the reference site).
 */
@Directive({
  selector: '[appCountUp]',
})
export class CountUpDirective implements AfterViewInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly appCountUp = input.required<number>();
  readonly suffix = input('');
  readonly duration = input(1600);

  private observer?: IntersectionObserver;
  private raf = 0;

  ngAfterViewInit(): void {
    const target = this.appCountUp();

    // On the server, leave the template's interpolated final value in place
    // (so prerendered HTML and no-JS visitors see the real number).
    if (!this.isBrowser) return;

    if (typeof IntersectionObserver === 'undefined') {
      this.render(target);
      return;
    }

    this.render(0);
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          this.observer?.disconnect();
          this.animate(target);
        }
      },
      { threshold: 0.5 },
    );
    this.observer.observe(this.el.nativeElement);
  }

  private animate(target: number): void {
    const start = performance.now();
    const total = this.duration();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / total, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      this.render(Math.round(eased * target));
      if (progress < 1) {
        this.raf = requestAnimationFrame(tick);
      }
    };
    this.raf = requestAnimationFrame(tick);
  }

  private render(value: number): void {
    this.el.nativeElement.textContent = `${value}${this.suffix()}`;
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.raf) cancelAnimationFrame(this.raf);
  }
}
