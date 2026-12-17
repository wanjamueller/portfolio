import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Round sticker on a project image: blue "Featured Project" sticker or yellow name stamp.
 */
@Component({
  imports: [TranslatePipe],
  selector: 'app-project-sticker',
  styleUrl: './project-sticker.scss',
  templateUrl: './project-sticker.html',
})
export class ProjectSticker {
  /** `true` = blue "Featured Project" sticker, `false` = yellow name stamp. */
  featured = input(false); // true = blue "Featured Project", false = yellow name stamp
}
