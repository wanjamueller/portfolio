import { Component, inject } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

/**
 * EN/DE switch used in the header and in the mobile menu.
 */
@Component({
  imports: [TranslatePipe],
  selector: 'app-language-toggle',
  styleUrl: './language-toggle.scss',
  templateUrl: './language-toggle.html',
})
export class LanguageToggle {
  /** ngx-translate service that loads and switches the texts. */
  private translate = inject(TranslateService);
  /** Active language as a signal: `'en'` or `'de'`. */
  lang = this.translate.currentLang; // a signal: 'en' or 'de'

  /**
   * Switches the page to the given language and saves the choice for the next visit.
   *
   * @param lang - Language to switch to.
   */
  use(lang: 'en' | 'de') {
    this.translate.use(lang);
    localStorage.setItem('lang', lang); // remembered on the next visit
  }

  /** Switches to the other language. */
  toggle() {
    this.use(this.lang() === 'de' ? 'en' : 'de');
  }
}
