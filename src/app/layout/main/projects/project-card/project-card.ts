import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../../../interfaces/project.interface';
import { ProjectSticker } from '../project-sticker/project-sticker';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Preview card of one project in the projects list, linking to its detail page.
 */
@Component({
  imports: [RouterLink, ProjectSticker, TranslatePipe],
  selector: 'app-project-card',
  styleUrl: './project-card.scss',
  templateUrl: './project-card.html',
})
export class ProjectCard {
  /** The project to show. */
  project = input.required<Project>();
}
