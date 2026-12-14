export interface ProjectSpec {
  camera: string;
  lighting: string;
  kinematics: string;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  category: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  aspectRatio: string;
  gridSpan: string;
  techStack: string[];
  specs: ProjectSpec;
}
