import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

/** Element id of the home flyer section (the viewer scrolls the page there). */
export const FLYER_SECTION_ID = 'flyer';

/**
 * Opens the full-menu flyer viewer from anywhere on the home page (hero button, flyer section).
 * `startPage` 0 = cover, 1 = the full menu. When opened from far up the page, the page is first
 * scrolled to the flyer section behind the viewer so closing it leaves the visitor right there.
 */
@Injectable({ providedIn: 'root' })
export class FlyerViewerService {
  private readonly doc = inject(DOCUMENT);

  readonly isOpen = signal(false);
  readonly startPage = signal(0);
  private alignOnClose = false;

  open(startPage = 0, scrollToSection = false): void {
    this.alignOnClose = scrollToSection;
    if (scrollToSection) {
      this.scrollToSection('instant');
    }
    this.startPage.set(startPage);
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
    if (this.alignOnClose) {
      this.alignOnClose = false;
      // The layout above may have settled while the viewer was open: land exactly on the flyer.
      requestAnimationFrame(() => this.scrollToSection('smooth'));
    }
  }

  private scrollToSection(behavior: ScrollBehavior): void {
    this.doc.getElementById(FLYER_SECTION_ID)?.scrollIntoView({ block: 'start', behavior });
  }
}
