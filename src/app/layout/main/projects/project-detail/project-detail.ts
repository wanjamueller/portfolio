import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../projects.data';
import { ProjectSticker } from '../project-sticker/project-sticker';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Detail page of one project, opened via `/projects/:slug`.
 */
@Component({
  imports: [RouterLink, ProjectSticker, TranslatePipe],
  selector: 'app-project-detail',
  styleUrl: './project-detail.scss',
  templateUrl: './project-detail.html',
})
export class ProjectDetail {
  /** Project slug from the URL (route input binding). */
  slug = input.required<string>(); // filled from the URL

  /** Position of the current project in {@link PROJECTS}. */
  private index = computed(() => PROJECTS.findIndex((p) => p.slug === this.slug()));
  /** The project shown on this page. */
  project = computed(() => PROJECTS[this.index()]);
  /** The project the "Next Project" link points to; after the last one it starts again at the first. */
  nextProject = computed(() => PROJECTS[(this.index() + 1) % PROJECTS.length]); // last → first
}
