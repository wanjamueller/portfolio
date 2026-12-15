import { Routes } from '@angular/router';
import { About } from './layout/main/about/about';
import { Skills } from './layout/main/skills/skills';
import { Projects } from './layout/main/projects/projects';
import { Contact } from './layout/main/contact/contact';
import { Main } from './layout/main/main';
import { Hero } from './layout/main/hero/hero';
import { Imprint } from './layout/imprint/imprint';
import { PROJECTS } from './layout/main/projects/projects.data';
import { ProjectDetail } from './layout/main/projects/project-detail/project-detail';

export const routes: Routes = [
  { path: '', component: Main },
  { path: 'hero', component: Hero },
  { path: 'about', component: About },
  { path: 'skills', component: Skills },
  { path: 'projects', component: Projects },
  { path: 'contact', component: Contact },
  { path: 'imprint', component: Imprint },
  {
    path: 'projects/:slug',
    component: ProjectDetail,
    data: { project: true }, // header and footer rely on this flag
    canMatch: [(_route, segments) => PROJECTS.some((p) => p.slug === segments[1]?.path)],
  },
  { path: 'pollo', redirectTo: 'projects/pollo' }, // keeps old links working
  { path: '**', redirectTo: '' },
];
