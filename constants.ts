import { Category, PortfolioItem } from './types';

// ==========================================
// INSTRUCTIONS:
// To add a new card, copy one of the objects inside the array
// and paste it at the end. Change the 'id', 'title', 'description',
// and 'imageUrl' to match your new project.
// ==========================================

export const ABOUT_ME_TEXT = `
  I am a passionate multi-disciplinary designer with over 5 years of experience in the creative industry. 
  My journey started with traditional graphic design, but my curiosity led me to explore motion graphics, 
  3D modeling, and eventually front-end development. I believe that good design is not just about how things look, 
  but how they work and how they make people feel. I am constantly learning new tools and technologies to push 
  the boundaries of digital art.
`;

export const PORTFOLIO_DATA: PortfolioItem[] = [
  // Graphic Design
  {
    id: 'gd-1',
    title: 'Minimalist Brand Identity',
    description: 'A complete rebrand for a modern coffee shop focusing on clean lines and earth tones.',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    category: Category.GraphicDesign,
  },
  {
    id: 'gd-2',
    title: 'Tech Conference Poster',
    description: 'Large format print design for an international technology summit in Berlin.',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    category: Category.GraphicDesign,
  },
  {
    id: 'gd-3',
    title: 'Editorial Magazine Layout',
    description: 'Spread design for a fashion lifestyle magazine featuring custom typography.',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    category: Category.GraphicDesign,
  },

  // Video Editing & Motion
  {
    id: 'vm-1',
    title: 'Sports Commercial',
    description: 'High-energy video edit with kinetic typography and fast-paced cuts.',
    imageUrl: 'https://picsum.photos/800/600?random=4',
    category: Category.Motion,
  },
  {
    id: 'vm-2',
    title: 'App Explainer Video',
    description: 'Smooth motion graphics explaining the UI/UX of a fintech mobile application.',
    imageUrl: 'https://picsum.photos/800/600?random=5',
    category: Category.Motion,
  },
  {
    id: 'vm-3',
    title: 'Music Festival Recap',
    description: 'Color grading and sound design for a summer music festival aftermovie.',
    imageUrl: 'https://picsum.photos/800/600?random=6',
    category: Category.Motion,
  },

  // 3D Animation
  {
    id: '3d-1',
    title: 'Abstract Geometry',
    description: 'A loopable 3D animation exploring cloth simulation and glass textures.',
    imageUrl: 'https://picsum.photos/800/600?random=7',
    category: Category.Animation3D,
  },
  {
    id: '3d-2',
    title: 'Product Render',
    description: 'Photorealistic product visualization for a new luxury perfume bottle.',
    imageUrl: 'https://picsum.photos/800/600?random=8',
    category: Category.Animation3D,
  },
  {
    id: '3d-3',
    title: 'Character Walk Cycle',
    description: 'Low-poly character rigging and animation for an indie game project.',
    imageUrl: 'https://picsum.photos/800/600?random=9',
    category: Category.Animation3D,
  },

  // Web Design
  {
    id: 'wd-1',
    title: 'E-Commerce Dashboard',
    description: 'UI design and React implementation for a sales analytics dashboard.',
    imageUrl: 'https://picsum.photos/800/600?random=10',
    category: Category.WebDesign,
  },
  {
    id: 'wd-2',
    title: 'Architect Portfolio',
    description: 'Minimalist website design focusing on large imagery and whitespace.',
    imageUrl: 'https://picsum.photos/800/600?random=11',
    category: Category.WebDesign,
  },
  {
    id: 'wd-3',
    title: 'Restaurant Landing Page',
    description: 'Responsive landing page with reservation booking system integration.',
    imageUrl: 'https://picsum.photos/800/600?random=12',
    category: Category.WebDesign,
  },
];