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
  private url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  /** `true` on the legal pages (imprint, privacy policy) → light footer with dark text. */
  onLegal = computed(() => ['/imprint', '/privacy'].some((path) => this.url().startsWith(path)));

  /** `true` on project detail pages (route data `project: true`) → blended text. */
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
}
