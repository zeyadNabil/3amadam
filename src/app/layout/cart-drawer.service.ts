import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartDrawerService {
  private readonly openSignal = signal(false);
  readonly open = this.openSignal.asReadonly();

  toggle(): void {
    this.openSignal.update((v) => !v);
  }

  close(): void {
    this.openSignal.set(false);
  }

  show(): void {
    this.openSignal.set(true);
  }
}