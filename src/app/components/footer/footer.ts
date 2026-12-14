import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  isDonateOpen = signal(false);

  toggleDonate(event: Event) {
    event.stopPropagation();
    this.isDonateOpen.update((open) => !open);
  }

  closeDonate() {
    this.isDonateOpen.set(false);
  }

  @HostListener('document:click')
  onDocumentClick() {
    if (this.isDonateOpen()) {
      this.isDonateOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.isDonateOpen()) {
      this.isDonateOpen.set(false);
    }
  }
}
