import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = "" }) => {
  return (
    <section id={id} className={`py-24 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <div className="flex items-center justify-center gap-4">
                <span className="h-px w-12 bg-blue-500"></span>
                <p className="text-blue-400 uppercase tracking-widest font-semibold text-sm">
                    {subtitle}
                </p>
                <span className="h-px w-12 bg-blue-500"></span>
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
};