import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../../../interfaces/project.interface';
import { ProjectSticker } from '../project-sticker/project-sticker';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, ProjectSticker, TranslatePipe],
  selector: 'app-project-card',
  styleUrl: './project-card.scss',
  templateUrl: './project-card.html',
})
export class ProjectCard {
  project = input.required<Project>();
}
