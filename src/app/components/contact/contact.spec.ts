import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Contact } from './contact';

function createMockResponse(body: unknown, ok = true, status = ok ? 200 : 500): Response {
  return {
    ok,
    status,
    json: vi.fn().mockResolvedValue(body),
  } as unknown as Response;
}

describe('Contact', () => {
  let component: Contact;
  let fixture: ComponentFixture<Contact>;
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    await TestBed.configureTestingModule({
      imports: [Contact],
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('should create and include a hidden _honey honeypot field', () => {
    expect(component).toBeTruthy();
    const honeyInput = fixture.nativeElement.querySelector('input[name="_honey"]') as HTMLInputElement | null;
    expect(honeyInput).not.toBeNull();
    expect(honeyInput?.classList.contains('hidden')).toBe(true);
  });

  it('should validate required fields and reject whitespace-only values without calling fetch', async () => {
    component.name = '   ';
    component.email = '  test@example.com  ';
    component.message = '   ';

    await component.onSubmit(new Event('submit'));
    fixture.detectChanges();

    expect(fetchMock).not.toHaveBeenCalled();
    expect(component.submitError()).toBe(true);
    expect(component.submitSuccess()).toBe(false);
    expect(component.name).toBe('   ');
    expect(component.email).toBe('  test@example.com  ');
    expect(component.message).toBe('   ');
  });

  it('should submit trimmed payload and clear form when response.ok is true and data.success is boolean true', async () => {
    fetchMock.mockResolvedValue(createMockResponse({ success: true, message: 'Sent' }, true, 200));

    component.name = '  Vann Sak  ';
    component.email = '  visitor@example.com  ';
    component.message = '  Hello from portfolio!  ';

    await component.onSubmit(new Event('submit'));
    fixture.detectChanges();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('https://formsubmit.co/ajax/vannsak703@gmail.com');
    expect(init.method).toBe('POST');
    expect(init.headers).toEqual({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });

    const sentBody = JSON.parse(init.body as string);
    expect(sentBody).toEqual({
      name: 'Vann Sak',
      email: 'visitor@example.com',
      message: 'Hello from portfolio!',
      _subject: 'New message from Vann Sak portfolio',
      _template: 'table',
      _url: window.location.href,
      _honey: '',
    });

    expect(component.submitSuccess()).toBe(true);
    expect(component.submitError()).toBe(false);
    expect(component.name).toBe('');
    expect(component.email).toBe('');
    expect(component.message).toBe('');
  });

  it('should treat string "true" as confirmed success and clear the form', async () => {
    fetchMock.mockResolvedValue(createMockResponse({ success: 'true', message: 'The form was submitted successfully.' }, true, 200));

    component.name = 'Jane Doe';
    component.email = 'jane@example.com';
    component.message = 'Interested in collaborating.';

    await component.onSubmit(new Event('submit'));
    fixture.detectChanges();

    expect(component.submitSuccess()).toBe(true);
    expect(component.submitError()).toBe(false);
    expect(component.name).toBe('');
    expect(component.email).toBe('');
    expect(component.message).toBe('');
  });

  it('should treat HTTP 200 with data.success === "false" as failure, preserve inputs, and show mailto link', async () => {
    fetchMock.mockResolvedValue(createMockResponse({ success: 'false', message: 'Submission rejected.' }, true, 200));

    component.name = 'Jane Doe';
    component.email = 'jane@example.com';
    component.message = 'Keep my message please.';

    await component.onSubmit(new Event('submit'));
    fixture.detectChanges();

    expect(component.submitSuccess()).toBe(false);
    expect(component.submitError()).toBe(true);
    expect(component.activationRequired()).toBe(false);
    expect(component.name).toBe('Jane Doe');
    expect(component.email).toBe('jane@example.com');
    expect(component.message).toBe('Keep my message please.');

    const mailtoLink = fixture.nativeElement.querySelector('a[href="mailto:vannsak703@gmail.com"]') as HTMLAnchorElement | null;
    expect(mailtoLink).not.toBeNull();
  });

  it('should treat non-OK HTTP response as failure even if data.success is true', async () => {
    fetchMock.mockResolvedValue(createMockResponse({ success: true }, false, 500));

    component.name = 'Jane Doe';
    component.email = 'jane@example.com';
    component.message = 'Server error test.';

    await component.onSubmit(new Event('submit'));
    fixture.detectChanges();

    expect(component.submitSuccess()).toBe(false);
    expect(component.submitError()).toBe(true);
    expect(component.name).toBe('Jane Doe');
    expect(component.email).toBe('jane@example.com');
    expect(component.message).toBe('Server error test.');
  });

  it('should handle activation-required responses clearly and preserve form values', async () => {
    fetchMock.mockResolvedValue(
      createMockResponse(
        {
          success: 'false',
          message:
            "This form needs Activation. We've sent you an email containing an 'Activate Form' link. Just click it and your form is ready to go!",
        },
        true,
        200
      )
    );

    component.name = 'Alex';
    component.email = 'alex@example.com';
    component.message = 'First test after deployment.';

    await component.onSubmit(new Event('submit'));
    fixture.detectChanges();

    expect(component.submitSuccess()).toBe(false);
    expect(component.submitError()).toBe(true);
    expect(component.activationRequired()).toBe(true);
    expect(component.errorMessage()).toContain('Activate Form');
    expect(component.name).toBe('Alex');
    expect(component.email).toBe('alex@example.com');
    expect(component.message).toBe('First test after deployment.');

    const alertEl = fixture.nativeElement.querySelector('[role="alert"]') as HTMLElement | null;
    expect(alertEl?.textContent).toContain('Activate Form');
    expect(alertEl?.querySelector('a[href="mailto:vannsak703@gmail.com"]')).not.toBeNull();
  });

  it('should prevent duplicate submissions while a request is in flight and show Sending...', async () => {
    let resolveFetch!: (value: Response) => void;
    const pendingPromise = new Promise<Response>((resolve) => {
      resolveFetch = resolve;
    });
    fetchMock.mockReturnValue(pendingPromise);

    component.name = 'Sam';
    component.email = 'sam@example.com';
    component.message = 'Testing duplicate submit protection.';

    const firstSubmit = component.onSubmit(new Event('submit'));
    fixture.detectChanges();

    const submitButton = fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(component.isSubmitting()).toBe(true);
    expect(submitButton.disabled).toBe(true);
    expect(submitButton.textContent?.trim()).toBe('Sending...');

    // Trigger duplicate submission while in flight
    const secondSubmit = component.onSubmit(new Event('submit'));
    expect(fetchMock).toHaveBeenCalledTimes(1);

    resolveFetch(createMockResponse({ success: 'true' }, true, 200));
    await Promise.all([firstSubmit, secondSubmit]);
    fixture.detectChanges();

    expect(component.isSubmitting()).toBe(false);
    expect(submitButton.disabled).toBe(false);
    expect(submitButton.textContent?.trim()).toBe('Send Message');
    expect(component.submitSuccess()).toBe(true);
  });

  it('should silently ignore bot submissions when the honeypot field is filled', async () => {
    component.name = 'Bot';
    component.email = 'bot@spam.example';
    component.message = 'Buy stuff!';
    component.honeypot = 'http://spam.link';

    await component.onSubmit(new Event('submit'));

    expect(fetchMock).not.toHaveBeenCalled();
    expect(component.submitSuccess()).toBe(false);
    expect(component.submitError()).toBe(false);
  });
});
