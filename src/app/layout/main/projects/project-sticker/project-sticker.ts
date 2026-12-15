import { Component, input } from '@angular/core';

@Component({
  selector: 'app-project-sticker',
  styleUrl: './project-sticker.scss',
  templateUrl: './project-sticker.html',
})
export class ProjectSticker {
  featured = input(false); // true = blue "Featured Project", false = yellow name stamp
}
