import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../projects.data';
import { ProjectSticker } from '../project-sticker/project-sticker';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, ProjectSticker, TranslatePipe],
  selector: 'app-project-detail',
  styleUrl: './project-detail.scss',
  templateUrl: './project-detail.html',
})
export class ProjectDetail {
  slug = input.required<string>(); // filled from the URL

  private index = computed(() => PROJECTS.findIndex((p) => p.slug === this.slug()));
  project = computed(() => PROJECTS[this.index()]);
  nextProject = computed(() => PROJECTS[(this.index() + 1) % PROJECTS.length]); // last → first
}
