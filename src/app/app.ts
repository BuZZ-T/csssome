import { Component, HostListener, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Nav } from './nav/nav';
import { DEMOS } from './app.routes';

@Component({
  imports: [Nav, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  readonly demos = DEMOS;
  readonly navOpen = signal(false);

  constructor(router: Router) {
    // Close the mobile drawer after any navigation so a selected
    // feature link dismisses it.
    router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.navOpen.set(false);
      }
    });
  }

  toggleNav(): void {
    this.navOpen.update((open) => !open);
  }

  closeNav(): void {
    this.navOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.navOpen()) {
      this.closeNav();
    }
  }
}
