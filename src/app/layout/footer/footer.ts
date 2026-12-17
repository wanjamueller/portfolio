import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { filter, map } from 'rxjs';

/**
 * Site footer with logo, copyright, legal notice link and social links.
 *
 * Switches to a light version on the legal pages and to blended text on project pages.
 */
@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  /** Angular router, used to react to navigation. */
  private router = inject(Router);

  /** Current URL, updated after every finished navigation. */
  // invert method to show footer in $black when background is white
  private url = toSignal(
    // creates a signal that always holds the current URL
    this.router.events.pipe(
      // router.events emits many events during every navigation (start, end, errors, …)
      filter((event) => event instanceof NavigationEnd), // keep only "navigation finished" events, when the URL is final
      map(() => this.router.url), // turn each of those events into the current URL string, e.g. "/imprint"
    ),
    { initialValue: this.router.url }, // value to use before the first navigation has finished (e.g. right after a reload)
  );

  /** `true` on the legal pages (imprint, privacy policy) → light footer with dark text. */
  onLegal = computed(() => ['/imprint', '/privacy'].some((path) => this.url().startsWith(path))); // recalculates automatically whenever url changes

  /** `true` on project detail pages (route data `project: true`) → blended text. */
  onProject = toSignal(
    // same logic as in the header: true when the active route has data: { project: true }
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd), // only "navigation finished" events
      map(() => {
        let route = this.router.routerState.snapshot.root; // start at the root of the route tree
        while (route.firstChild) route = route.firstChild; // walk down to the active page
        return route.data['project'] === true; // read the flag from app.routes.ts
      }),
    ),
    { initialValue: false }, // before the first navigation has finished
  );
}
