import { Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface FormSubmitResponse {
  success?: boolean | string;
  message?: string;
}

@Component({
  selector: 'app-contact',
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnDestroy {
  readonly recipientEmail = 'vannsak703@gmail.com';
  readonly formSubmitEndpoint = 'https://formsubmit.co/ajax/vannsak703@gmail.com';

  name = '';
  email = '';
  message = '';
  honeypot = '';

  isSubmitting = signal(false);
  submitSuccess = signal(false);
  submitError = signal(false);
  activationRequired = signal(false);
  errorMessage = signal('');

  private successTimeoutId: ReturnType<typeof setTimeout> | null = null;

  ngOnDestroy(): void {
    if (this.successTimeoutId !== null) {
      clearTimeout(this.successTimeoutId);
      this.successTimeoutId = null;
    }
  }

  async onSubmit(event: Event): Promise<void> {
    event.preventDefault();

    if (this.isSubmitting()) {
      return;
    }

    // Silently ignore bot submissions that fill in the hidden honeypot field
    if (this.honeypot.trim().length > 0) {
      return;
    }

    const trimmedName = this.name.trim();
    const trimmedEmail = this.email.trim();
    const trimmedMessage = this.message.trim();

    this.submitSuccess.set(false);
    this.submitError.set(false);
    this.activationRequired.set(false);
    this.errorMessage.set('');

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      this.submitError.set(true);
      this.errorMessage.set('Please fill out your name, email, and message before sending.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      this.submitError.set(true);
      this.errorMessage.set('Please enter a valid email address.');
      return;
    }

    if (this.successTimeoutId !== null) {
      clearTimeout(this.successTimeoutId);
      this.successTimeoutId = null;
    }

    this.isSubmitting.set(true);

    const payload = {
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
      _subject: 'New message from Vann Sak portfolio',
      _template: 'table',
      _url: typeof window !== 'undefined' ? window.location.href : '',
      _honey: this.honeypot,
    };

    try {
      const response = await fetch(this.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      let data: FormSubmitResponse | null = null;
      try {
        data = (await response.json()) as FormSubmitResponse;
      } catch {
        data = null;
      }

      const isConfirmedSuccess =
        response.ok && (data?.success === true || data?.success === 'true');

      if (isConfirmedSuccess) {
        this.submitSuccess.set(true);
        this.name = '';
        this.email = '';
        this.message = '';
        this.honeypot = '';
        this.successTimeoutId = setTimeout(() => {
          this.submitSuccess.set(false);
          this.successTimeoutId = null;
        }, 5000);
        return;
      }

      const serverMessage = typeof data?.message === 'string' ? data.message.trim() : '';
      if (/activat/i.test(serverMessage)) {
        this.activationRequired.set(true);
        this.submitError.set(true);
        this.errorMessage.set(
          'This contact form requires one-time activation before it can deliver messages. Please check the recipient inbox or spam folder for the FormSubmit "Activate Form" email, click the link, and submit again.'
        );
      } else {
        this.submitError.set(true);
        this.errorMessage.set(
          serverMessage || 'Unable to send your message right now. Please try again or email me directly.'
        );
      }
    } catch {
      this.submitError.set(true);
      this.errorMessage.set(
        'Network error while sending your message. Please check your connection and try again, or email me directly.'
      );
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
