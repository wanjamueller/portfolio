import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * References section with three colleague testimonials.
 */
@Component({
  imports: [TranslatePipe],
  selector: 'app-references',
  styleUrl: './references.scss',
  templateUrl: './references.html',
})
export class References {}
