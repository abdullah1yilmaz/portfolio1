import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Section } from './components/Section';
import { ProjectCard } from './components/ProjectCard';
import { Footer } from './components/Footer';
import { PORTFOLIO_DATA, ABOUT_ME_TEXT } from './constants';
import { Category } from './types';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark text-gray-100 flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* About Me Section */}
        <Section id="about" title="About Me" className="bg-dark">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <img 
                  src="https://picsum.photos/600/600" 
                  alt="Profile" 
                  className="relative w-full h-auto rounded-lg shadow-2xl grayscale hover:grayscale-0 transition-all duration-500 object-cover aspect-square"
                />
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-white">Creative Visionary & Tech Enthusiast</h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                {ABOUT_ME_TEXT}
              </p>
              <div className="flex gap-4">
                 <a href="#contact" className="px-6 py-3 bg-white text-black font-bold rounded hover:bg-gray-200 transition-colors">
                    Contact Me
                 </a>
                 <a href="#graphic-design" className="px-6 py-3 border border-white text-white font-bold rounded hover:bg-white hover:text-black transition-colors">
                    View Work
                 </a>
              </div>
            </div>
          </div>
        </Section>

        {/* Graphic Design Section */}
        <Section id="graphic-design" title="Graphic Design" subtitle="Branding, Typography, and Print Design" className="bg-card/50">
          <p className="text-gray-400 max-w-2xl mx-auto text-center mb-12">
            A collection of brand identity projects, logotypes, and marketing materials designed to communicate clear visual messages.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO_DATA.filter(item => item.category === Category.GraphicDesign).map((item) => (
              <ProjectCard key={item.id} item={item} />
            ))}
          </div>
        </Section>

        {/* Video Editing & Motion Graphics */}
        <Section id="motion" title="Video Editing & Motion" subtitle="Bringing stories to life through movement" className="bg-dark">
          <p className="text-gray-400 max-w-2xl mx-auto text-center mb-12">
            Dynamic motion graphics and professional video editing for commercials, social media, and narrative storytelling.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO_DATA.filter(item => item.category === Category.Motion).map((item) => (
              <ProjectCard key={item.id} item={item} />
            ))}
          </div>
        </Section>

        {/* 3D Animation */}
        <Section id="3d" title="3D Animation" subtitle="Exploring depth, texture, and lighting" className="bg-card/50">
           <p className="text-gray-400 max-w-2xl mx-auto text-center mb-12">
            Immersive 3D renders and animations focusing on realistic lighting, texturing, and character design.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO_DATA.filter(item => item.category === Category.Animation3D).map((item) => (
              <ProjectCard key={item.id} item={item} />
            ))}
          </div>
        </Section>

        {/* Web Design & Coding */}
        <Section id="web" title="Web Design & Coding" subtitle="Functional, responsive, and aesthetic interfaces" className="bg-dark">
           <p className="text-gray-400 max-w-2xl mx-auto text-center mb-12">
            Modern web experiences built with clean code and user-centric design principles.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO_DATA.filter(item => item.category === Category.WebDesign).map((item) => (
              <ProjectCard key={item.id} item={item} />
            ))}
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
};

export default App;