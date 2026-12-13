import { Component, HostListener, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {
  readonly navItems = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  readonly techRingItems = [
    { label: 'Flutter', accent: true },
    { label: 'Dart', accent: false },
    { label: 'GetX', accent: true },
    { label: 'Angular', accent: false },
    { label: 'Node.js', accent: true },
    { label: 'ASP.NET', accent: false },
    { label: 'Python Flask', accent: true },
    { label: 'AWS EC2', accent: false },
    { label: 'Nginx', accent: true },
    { label: 'SSL', accent: false },
    { label: 'Roblox Luau', accent: true },
    { label: 'REST API', accent: false },
  ];

  isDarkMode = signal<boolean>(true);
  isHidden = signal<boolean>(false);
  isMobileMenuOpen = signal<boolean>(false);
  activeSection = signal<string>('');

  private lastScrollY = 0;
  private lockVisibleUntil = 0;

  ngOnInit() {
    if (typeof window !== 'undefined') {
      const isDark = document.documentElement.classList.contains('dark');
      this.isDarkMode.set(isDark);
      this.lastScrollY = window.scrollY;
      this.updateActiveSection();
    }
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update((open) => !open);
    if (this.isMobileMenuOpen()) {
      this.isHidden.set(false);
    }
  }

  setActiveSection(sectionId: string) {
    this.activeSection.set(sectionId);
    this.isMobileMenuOpen.set(false);
    this.isHidden.set(false);
    this.lockVisibleUntil = Date.now() + 900;
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    if (typeof window === 'undefined') return;

    const currentScrollY = window.scrollY;

    if (Date.now() < this.lockVisibleUntil || this.isMobileMenuOpen()) {
      this.isHidden.set(false);
      this.lastScrollY = currentScrollY;
      return;
    }

    this.updateActiveSection();

    if (Math.abs(currentScrollY - this.lastScrollY) < 6) {
      return;
    }

    if (currentScrollY <= 10) {
      this.isHidden.set(false);
    } else if (currentScrollY > this.lastScrollY && currentScrollY > 64) {
      // Scrolling down -> hide header
      this.isHidden.set(true);
    } else if (currentScrollY < this.lastScrollY) {
      // Scrolling up -> show header
      this.isHidden.set(false);
    }

    this.lastScrollY = currentScrollY;
  }

  private updateActiveSection() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (nearBottom) {
      this.activeSection.set('contact');
      return;
    }

    const triggerLine = window.innerHeight * 0.4;
    let current = '';

    for (const item of this.navItems) {
      const el = document.getElementById(item.id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= triggerLine) {
        current = item.id;
      }
    }

    this.activeSection.set(current);
  }

  toggleTheme() {
    this.isDarkMode.set(!this.isDarkMode());
    if (typeof window !== 'undefined') {
      if (this.isDarkMode()) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }
}
