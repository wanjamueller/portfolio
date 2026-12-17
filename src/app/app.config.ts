import {
  ApplicationConfig,
  DOCUMENT,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

/**
 * Global application configuration, passed to `bootstrapApplication()` in `main.ts`.
 *
 * - Router with component input binding (route params become `input()`s) and
 *   in-page anchor scrolling for the `#about`, `#skills` … links.
 * - ngx-translate: loads the texts from `./i18n/<lang>.json`, falls back to English.
 * - App initializer: picks the start language (saved choice → browser language → English)
 *   and keeps `<html lang>` in sync with the active language.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    provideTranslateService({
      fallbackLang: 'en',
      loader: provideTranslateHttpLoader({ prefix: './i18n/', suffix: '.json' }),
    }),
    provideAppInitializer(() => {
      const translate = inject(TranslateService);
      const document = inject(DOCUMENT);
      translate.onLangChange.subscribe(({ lang }) => (document.documentElement.lang = lang));
      const saved = localStorage.getItem('lang');
      const browser = translate.getBrowserLang() === 'de' ? 'de' : 'en';
      return translate.use(saved === 'de' || saved === 'en' ? saved : browser);
    }),
  ],
};
