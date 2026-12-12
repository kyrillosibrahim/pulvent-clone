import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

import { CONTACT, WEB3FORMS_ACCESS_KEY } from '../../core/data/site-data';

const ENDPOINT = 'https://api.web3forms.com/submit';

@Component({
  selector: 'app-contact-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, TranslatePipe],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.scss',
})
export class ContactSection {
  private readonly fb = inject(FormBuilder);

  readonly contact = CONTACT;
  readonly submitting = signal(false);
  readonly submitted = signal(false);
  readonly error = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: [''],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(5)]],
    botcheck: [''],
  });

  invalid(field: 'name' | 'phone' | 'email' | 'message'): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.touched || c.dirty);
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, phone, email, message, botcheck } = this.form.getRawValue();

    if (botcheck) {
      this.form.reset();
      this.submitted.set(true);
      return;
    }

    this.error.set(false);
    this.submitting.set(true);

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'رسالة جديدة من موقع Nexora',
          from_name: 'Nexora Website',
          name,
          email,
          phone,
          message,
        }),
      });
      const data = await res.json();

      if (data?.success === true) {
        this.form.reset();
        this.submitted.set(true);
      } else {
        this.error.set(true);
      }
    } catch {
      this.error.set(true);
    } finally {
      this.submitting.set(false);
    }
  }
}
