import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { personal } from '../config/personal';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#F7F7F2]/80 backdrop-blur-md border-b border-[#151A17]/10'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link to="/" className="font-heading font-bold text-lg md:text-xl tracking-wider text-[#151A17]">
          {personal.displayBrand}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
          <Link to="/" className="hover:text-[#A7C957] transition-colors">HOME</Link>
          <Link to="/work" className="hover:text-[#A7C957] transition-colors">WORK</Link>
          <Link to="/about" className="hover:text-[#A7C957] transition-colors">ABOUT</Link>
          <Link to="/services" className="hover:text-[#A7C957] transition-colors">SERVICES</Link>
          <Link to="/contact" className="hover:text-[#A7C957] transition-colors">CONTACT</Link>
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            data-cursor="GO"
            className="inline-flex items-center space-x-1 px-4 py-2 border border-[#151A17] text-xs uppercase font-semibold tracking-widest hover:bg-[#151A17] hover:text-[#F7F7F2] transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-[#151A17]"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] bg-[#F7F7F2] z-50 flex flex-col justify-between p-8 border-t border-[#151A17]/10">
          <div className="flex flex-col space-y-6 text-2xl font-heading font-bold tracking-tight">
            <Link to="/">HOME</Link>
            <Link to="/work">WORK</Link>
            <Link to="/about">ABOUT</Link>
            <Link to="/services">SERVICES</Link>
            <Link to="/contact">CONTACT</Link>
          </div>
          <div className="pt-6 border-t border-[#151A17]/10">
            <Link
              to="/contact"
              className="w-full flex items-center justify-center space-x-2 py-4 bg-[#151A17] text-[#F7F7F2] uppercase font-semibold text-sm tracking-widest"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}


