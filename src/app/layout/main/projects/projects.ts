import { Component } from '@angular/core';
import { ProjectCard } from './project-card/project-card';
import { PROJECTS } from './projects.data';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Projects section: intro text and one card per project.
 */
@Component({
  imports: [ProjectCard, TranslatePipe],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  /** Projects shown as cards. */
  projects = PROJECTS;
}
