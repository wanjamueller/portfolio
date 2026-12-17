import { Component } from '@angular/core';
import { ProjectCard } from './project-card/project-card';
import { PROJECTS } from './projects.data';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [ProjectCard, TranslatePipe],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  projects = PROJECTS;
}
