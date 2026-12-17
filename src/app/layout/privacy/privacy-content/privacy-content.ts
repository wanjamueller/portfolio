import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * The sections of the privacy policy, from the introduction to the "last updated" date.
 * Used by the privacy page and by the privacy dialog, so the text exists only once.
 */
@Component({
  imports: [TranslatePipe],
  selector: 'app-privacy-content',
  styleUrl: './privacy-content.scss',
  templateUrl: './privacy-content.html',
})
export class PrivacyContent {}
