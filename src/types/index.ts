export interface Project {
  name: string;
  services: string[];
  date: string;
  image: string; // path under /images/
}

export interface ServiceItem {
  letter: string;
  title: string;
}

export type SectionId =
  | 'hero'
  | 'who-we-are'
  | 'features'
  | 'preview'
  | 'projects'
  | 'services'
  | 'cta'
  | 'how-we-do'
  | 'footer';
