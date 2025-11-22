import React from 'react';
import { Mail, Instagram, Linkedin, Github, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          
          {/* Contact Info */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">Let's work together</h3>
            <p className="text-gray-400 mb-8 max-w-md">
              Have a project in mind? I'm available for freelance work and collaborations. 
              Let's create something amazing.
            </p>
            <a 
              href="mailto:hello@example.com" 
              className="inline-flex items-center text-2xl font-bold text-blue-400 hover:text-blue-300 transition-colors"
            >
              <Mail className="mr-3" />
              hello@example.com
            </a>
          </div>

          {/* Social Links */}
          <div className="flex flex-col justify-center md:items-end">
            <h4 className="text-white font-semibold mb-4 uppercase tracking-widest">Follow Me</h4>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-white transition-colors transform hover:scale-110">
                <Instagram size={28} />
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors transform hover:scale-110">
                <Linkedin size={28} />
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors transform hover:scale-110">
                <Github size={28} />
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors transform hover:scale-110">
                <Twitter size={28} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Modern Portfolio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};