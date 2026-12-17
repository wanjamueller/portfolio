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
  lang = this.translate.currentLang;

  /**
   * Switches the page to the given language and saves the choice for the next visit.
   *
   * @param lang - Language to switch to.
   */
  setLanguage(lang: 'en' | 'de') {
    this.translate.use(lang);
    localStorage.setItem('lang', lang);
  }

  /** Switches to the other language. */
  toggleLanguage() {
    this.setLanguage(this.lang() === 'de' ? 'en' : 'de');
  }
}
