import React from 'react';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-dark">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h2 className="text-xl md:text-2xl text-blue-400 font-semibold tracking-widest mb-4 uppercase">
          Graphic Designer & Web Developer
        </h2>
        <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tight leading-tight">
          Visual <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Storyteller</span>
        </h1>
        <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10">
          Crafting immersive digital experiences through motion, design, and code.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a 
            href="#graphic-design" 
            className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all transform hover:scale-105"
          >
            View Portfolio
          </a>
          <a 
            href="#contact" 
            className="px-8 py-4 border border-gray-600 text-white font-bold rounded-full hover:border-white hover:bg-white/5 transition-all"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-500">
        <ArrowDown size={32} />
      </div>
    </section>
  );
};