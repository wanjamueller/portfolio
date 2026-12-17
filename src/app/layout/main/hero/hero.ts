import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Hero section with polaroid, "Hello World" button and the animated job title.
 */
@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  /** Letters of "DEVELOPER", animated one by one in the template. */
  devChars = 'DEVELOPER'.split('');
  /** Letters of "Frontend", animated one by one in the template. */
  frontChars = 'Frontend'.split('');
}
