import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { personal } from '../config/personal';
import { socials } from '../config/socials';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#151A17] text-[#F7F7F2] pt-16 pb-8 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center pb-12 border-b border-white/10 gap-8">
        <div>
          <h2 className="font-heading font-bold text-2xl tracking-wider text-white">
            {personal.displayBrand}
          </h2>
          <p className="text-sm text-gray-400 mt-1 uppercase tracking-widest">
            {personal.title} • {personal.secondaryTitle}
          </p>
        </div>

        <nav className="flex flex-wrap gap-6 text-sm font-medium">
          <Link to="/work" className="hover:text-[#A7C957] transition-colors">Work</Link>
          <Link to="/about" className="hover:text-[#A7C957] transition-colors">About</Link>
          <Link to="/services" className="hover:text-[#A7C957] transition-colors">Services</Link>
          <Link to="/contact" className="hover:text-[#A7C957] transition-colors">Contact</Link>
        </nav>

        <div className="flex space-x-4 text-xs font-mono">
          {Object.entries(socials).map(([key, value]) => (
            <a
              key={key}
              href={value}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#A7C957] uppercase transition-colors"
            >
              {key}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
        <div>
          © 2026 {personal.name}. All rights reserved.
        </div>
        <button
          onClick={scrollToTop}
          className="inline-flex items-center space-x-1 hover:text-[#A7C957] transition-colors uppercase tracking-widest"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3 h-3" />
        </button>
      </div>
    </footer>
  );
}


