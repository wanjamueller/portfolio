import { Component, inject } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  imports: [TranslatePipe],
  selector: 'app-language-toggle',
  styleUrl: './language-toggle.scss',
  templateUrl: './language-toggle.html',
})
export class LanguageToggle {
  private translate = inject(TranslateService);
  lang = this.translate.currentLang; // a signal: 'en' or 'de'

  use(lang: 'en' | 'de') {
    this.translate.use(lang);
    localStorage.setItem('lang', lang); // remembered on the next visit
  }

  toggle() {
    this.use(this.lang() === 'de' ? 'en' : 'de');
  }
}
