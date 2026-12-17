import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { PrivacyContent } from './privacy-content/privacy-content';

/**
 * Privacy policy page (Datenschutzerklärung). All texts come from the `privacy` translation keys.
 * Shares its layout with the imprint through `legal.scss`.
 */
@Component({
  imports: [RouterLink, TranslatePipe, PrivacyContent],
  selector: 'app-privacy',
  styleUrl: '../legal.scss',
  templateUrl: './privacy.html',
})
export class Privacy {}
