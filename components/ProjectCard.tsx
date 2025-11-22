import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PortfolioItem } from '../types';

interface ProjectCardProps {
  item: PortfolioItem;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ item }) => {
  return (
    <div className="group relative bg-neutral-900 rounded-xl overflow-hidden shadow-lg border border-white/5 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2">
      {/* Image Container */}
      <div className="aspect-video w-full overflow-hidden relative">
        <img 
          src={item.imageUrl} 
          alt={item.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
           {item.link ? (
             <a href={item.link} className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform">
                <ExternalLink size={24} />
             </a>
           ) : (
             <span className="text-white text-sm font-semibold tracking-widest uppercase">Preview</span>
           )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
          {item.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          {item.description}
        </p>
      </div>
      
      {/* Decorative bottom line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
    </div>
  );
};