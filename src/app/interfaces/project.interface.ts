// projects/project.model.ts
export interface Project {
  slug: string; // used for the detail route
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}
