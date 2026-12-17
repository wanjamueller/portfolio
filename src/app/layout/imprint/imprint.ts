import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Legal notice page (Impressum). All texts come from the `imprint` translation keys.
 */
@Component({
  imports: [TranslatePipe],
  selector: 'app-imprint',
  styleUrl: '../legal.scss',
  templateUrl: './imprint.html',
})
export class Imprint {}
