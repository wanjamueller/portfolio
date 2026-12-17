import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Skills section with the technology icons and the peelable sticker.
 */
@Component({
  imports: [TranslatePipe],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills {
  /** `true` while the sticker is peeled off and shows the "interested in" technologies. */
  peeled = false;

  /** Peels the sticker off or sticks it back on. */
  togglePeel() {
    this.peeled = !this.peeled;
  }
}
