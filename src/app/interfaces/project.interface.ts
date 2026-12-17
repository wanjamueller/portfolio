/**
 * A technology used in a project, shown with its icon on the detail page.
 */
export interface ProjectSkill {
  /** Display name, e.g. "TypeScript". */
  name: string;
  /** Symbol id in `assets/icons/icons.svg`. */
  icon: 'JavaScript' | 'html' | 'scss' | 'type' | 'supa' | 'angular';
}
/**
 * One portfolio project, as listed in `projects.data.ts`.
 *
 * Text fields marked as translation keys hold an ngx-translate key
 * (e.g. `'projects.join.description'`) and are shown with the `translate` pipe.
 */
export interface Project {
  /** URL part of the detail page, e.g. `join` → `/projects/join`. */
  slug: string; // used for the detail route
  /** Project name, the same in every language. */
  title: string;
  /** Translation key of the short description. */
  description: string;
  /** Path of the preview image. */
  image: string;
  /** Translation key of the image's alt text. */
  imageAlt: string;
  /** `true` = highlighted with the blue "Featured Project" sticker. */
  featured?: boolean;
  /** Optional different image for the detail page. */
  detailImage?: string; // only if the detail page needs a different image
  /** Translation key of the implementation details text. */
  implementation: string;
  /** Translation key of the project duration, e.g. "5 weeks". */
  duration: string;
  /** Technologies used in the project. */
  skills: ProjectSkill[];
  /** Link to the GitHub repository. */
  githubUrl: string;
  /** Link to the live version. */
  liveUrl: string;
}
