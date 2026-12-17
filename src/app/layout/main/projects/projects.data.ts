import { Project } from '../../../interfaces/project.interface';

// projects/projects.data.ts
/**
 * All portfolio projects, in display order.
 * Text fields hold translation keys, see {@link Project}.
 */
export const PROJECTS: Project[] = [
  {
    slug: 'join',
    title: 'Join',
    description: 'projects.join.description',
    image: './assets/img/projects/join-laptop.png',
    imageAlt: 'projects.join.imageAlt',
    featured: true,
    implementation: 'projects.join.implementation',
    duration: 'projects.join.duration',
    skills: [
      { name: 'HTML', icon: 'html' },
      { name: 'SCSS', icon: 'scss' },
      { name: 'TypeScript', icon: 'type' },
      { name: 'Angular', icon: 'angular' },
      { name: 'Supabase', icon: 'supa' },
    ],
    githubUrl: 'https://github.com/wanjamueller/join',
    liveUrl: 'https://join.wanjamueller.com',
  },
  {
    slug: 'pollo',
    title: 'El Pollo Loco',
    description: 'projects.pollo.description',
    image: './assets/img/projects/loco.png',
    imageAlt: 'projects.pollo.imageAlt',
    featured: false,
    implementation: 'projects.pollo.implementation',
    duration: 'projects.pollo.duration',
    skills: [
      { name: 'JavaScript', icon: 'JavaScript' },
      { name: 'HTML', icon: 'html' },
      { name: 'SCSS', icon: 'scss' },
    ],
    githubUrl: 'https://github.com/wanjamueller/el_pollo_loco',
    liveUrl: 'https://pollo.wanjamueller.com',
  },
];
