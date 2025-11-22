export enum Category {
  GraphicDesign = 'graphic-design',
  Motion = 'motion',
  Animation3D = '3d',
  WebDesign = 'web',
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: Category;
  link?: string; // Optional link to full project
}