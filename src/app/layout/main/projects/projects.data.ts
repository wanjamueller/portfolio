import { Project } from '../../../interfaces/project.interface';

// projects/projects.data.ts
export const PROJECTS: Project[] = [
  {
    slug: 'join',
    title: 'Join',
    description:
      'Task manager inspired by the Kanban System. Create and organize tasks using drag and drop functions, assign users and categories.',
    image: './assets/img/projects/join-laptop.png',
    imageAlt: 'Join screenshot',
    featured: true,
  },
  {
    slug: 'pollo',
    title: 'El Pollo Loco',
    description:
      'Jump, run and throw game based on object-oriented approach. Help Pepe to find coins and tabasco salsa to fight against the crazy hen.',
    image: './assets/img/projects/loco.png',
    imageAlt: 'El Pollo Loco screenshot',
    featured: false,
  },
];
