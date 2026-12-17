import { Component, DOCUMENT, effect, HostListener, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { filter, map } from 'rxjs';
import { LanguageToggle } from '../../shared/language-toggle/language-toggle';

/**
 * Fixed site header with logo, desktop navigation, language toggle and the mobile burger menu.
 */
@Component({
  imports: [RouterLink, TranslatePipe, LanguageToggle],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  /** Angular router, used to react to navigation. */
  private router = inject(Router);
  /** The page's document, used to lock scrolling while the menu is open. */
  private document = inject(DOCUMENT);

  /** `true` on project detail pages (route data `project: true`) → blended navigation. */
  onProject = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => {
        let route = this.router.routerState.snapshot.root;
        while (route.firstChild) route = route.firstChild;
        return route.data['project'] === true;
      }),
    ),
    { initialValue: false },
  );

  /** `true` once the page is scrolled more than 100px → blurred header background. */
  scrolled = false;
  /** `true` while the mobile menu is open. */
  menuOpen = signal(false);
  /** `true` during the short hand-drawn icon animation after a burger tap. */
  pressing = signal(false);

  /**
   * Locks page scrolling while the menu is open and closes the menu after each navigation.
   */
  constructor() {
    effect(() => {
      this.document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
    });

    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.closeMenu());
  }

  /**
   * Opens or closes the mobile menu.
   * Shows the hand-drawn icon for 500ms first; taps during that time are ignored.
   */
  toggleMenu() {
    if (this.pressing()) return;

    this.pressing.set(true);

    setTimeout(() => {
      this.pressing.set(false);
      this.menuOpen.update((open) => !open);
    }, 500);
  }

  /** Closes the mobile menu. */
  closeMenu() {
    this.menuOpen.set(false);
  }

  /** Updates {@link scrolled} on every scroll. */
  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 100;
  }

  /** Closes the mobile menu when Escape is pressed. */
  @HostListener('document:keydown.escape')
  onEscape() {
    this.closeMenu();
  }
}
