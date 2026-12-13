import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Contact } from './contact';

describe('Contact', () => {
  let component: Contact;
  let fixture: ComponentFixture<Contact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create and render direct click-to-open links', () => {
    expect(component).toBeTruthy();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('a[href="https://github.com/vannsakk5s"]')).not.toBeNull();
    expect(el.querySelector('a[href="mailto:vannsak703@gmail.com"]')).not.toBeNull();
    expect(el.querySelector('a[href="https://t.me/Vann_Sakkk"]')).not.toBeNull();
    expect(el.querySelector('a[href="https://www.youtube.com/@SakShare2555"]')).not.toBeNull();
  });

  it('should copy email to clipboard and show Copied! feedback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const copyBtn = fixture.nativeElement.querySelector('button[type="button"]') as HTMLButtonElement;
    expect(copyBtn.textContent).toContain('Copy Email');
    expect(copyBtn.textContent).toContain('vannsak703@gmail.com');

    await component.copyEmail();
    fixture.detectChanges();

    expect(writeText).toHaveBeenCalledWith('vannsak703@gmail.com');
    expect(component.copied()).toBe(true);
    expect(copyBtn.textContent).toContain('Copied!');
  });
});
