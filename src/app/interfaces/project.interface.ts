export interface ProjectSkill {
  name: string;
  icon: 'JavaScript' | 'html' | 'scss' | 'type' | 'supa' | 'angular';
}
export interface Project {
  slug: string; // used for the detail route
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  detailImage?: string; // only if the detail page needs a different image
  implementation: string;
  duration: string;
  skills: ProjectSkill[];
  githubUrl: string;
  liveUrl: string;
}
