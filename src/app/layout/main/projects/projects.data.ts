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
    implementation:
      'Short text that describes your role or the workflow for this specific project. Let a recruiter know more about your knowledge and ability to work independently or collaboratively in a structured way.',
    duration: '5 weeks',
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
    description:
      'Jump, run and throw game based on object-oriented approach. Help Pepe to find coins and tabasco salsa to fight against the crazy hen.',
    image: './assets/img/projects/loco.png',
    imageAlt: 'El Pollo Loco screenshot',
    featured: false,
    implementation:
      'Short text that describes your role or the workflow for this specific project. Let a recruiter know more about your knowledge and ability to work independently or collaboratively in a structured way.',
    duration: '3 weeks',
    skills: [
      { name: 'JavaScript', icon: 'JavaScript' },
      { name: 'HTML', icon: 'html' },
      { name: 'SCSS', icon: 'scss' },
    ],
    githubUrl: 'https://github.com/wanjamueller/el_pollo_loco',
    liveUrl: 'https://pollo.wanjamueller.com',
  },
];
