import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../../../interfaces/project.interface';
import { ProjectSticker } from '../project-sticker/project-sticker';

@Component({
  imports: [RouterLink, ProjectSticker],
  selector: 'app-project-card',
  styleUrl: './project-card.scss',
  templateUrl: './project-card.html',
})
export class ProjectCard {
  project = input.required<Project>();
}
