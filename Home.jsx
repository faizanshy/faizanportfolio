import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import HeroVisual from '../components/HeroVisual';
import { personal } from '../config/personal';
import { projects } from '../data/projects';
import { services } from '../data/services';

export default function Home() {
  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto min-h-[85vh] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 text-xs font-semibold tracking-widest uppercase text-[#6F756F]">
              <span className="w-2 h-2 rounded-full bg-[#A7C957] animate-ping" />
              <span>{personal.availability}</span>
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl md:text-7xl leading-tight tracking-tight text-[#151A17]">
              I DESIGN IDEAS THAT GET NOTICED.
            </h1>

            <p className="text-lg md:text-xl text-[#6F756F] max-w-2xl font-normal leading-relaxed">
              {personal.bioShort}
            </p>

            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <Link
                to="/work"
                data-cursor="VIEW"
                className="inline-flex items-center space-x-2 px-6 py-3.5 bg-[#151A17] text-[#F7F7F2] font-semibold text-xs uppercase tracking-widest hover:bg-[#A7C957] hover:text-[#151A17] transition-all"
              >
                <span>VIEW MY WORK</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 px-6 py-3.5 border border-[#151A17] text-[#151A17] font-semibold text-xs uppercase tracking-widest hover:bg-[#151A17] hover:text-[#F7F7F2] transition-all"
              >
                <span>LET'S WORK TOGETHER</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* INTRODUCTION STRIP MARQUEE */}
      <section className="py-6 bg-[#151A17] text-[#F7F7F2] overflow-hidden border-y border-white/10">
        <div className="animate-marquee whitespace-nowrap flex space-x-12 text-sm font-heading tracking-widest uppercase font-semibold">
          <span>GRAPHIC DESIGN</span>
          <span>•</span>
          <span>BRANDING</span>
          <span>•</span>
          <span>DIGITAL DESIGN</span>
          <span>•</span>
          <span>SOCIAL MEDIA</span>
          <span>•</span>
          <span>AI CREATIVE</span>
          <span>•</span>
          <span>GRAPHIC DESIGN</span>
          <span>•</span>
          <span>BRANDING</span>
          <span>•</span>
          <span>DIGITAL DESIGN</span>
          <span>•</span>
          <span>SOCIAL MEDIA</span>
          <span>•</span>
          <span>AI CREATIVE</span>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div>
            <h2 className="font-heading font-bold text-3xl md:text-5xl tracking-tight">SELECTED WORK</h2>
            <p className="text-[#6F756F] text-sm mt-2">A collection of visual identities, digital experiences and creative projects.</p>
          </div>
          <Link to="/work" className="text-xs uppercase font-semibold tracking-widest border-b border-[#151A17] pb-1 hover:text-[#A7C957] hover:border-[#A7C957] transition-all">
            View All Projects ↗
          </Link>
        </div>

        {/* Editorial Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.slice(0, 4).map((project, idx) => (
            <Link
              key={project.id}
              to={`/work/${project.slug}`}
              data-cursor="VIEW"
              className={`group block relative ${idx === 0 ? 'md:col-span-2' : ''}`}
            >
              <div className="overflow-hidden rounded-lg bg-gray-200 aspect-[16/10] relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#151A17]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <span className="text-[#F7F7F2] font-semibold text-xs uppercase tracking-widest bg-[#151A17] px-4 py-2 rounded">
                    VIEW PROJECT ↗
                  </span>
                </div>
              </div>
              <div className="mt-4 flex justify-between items-baseline">
                <div>
                  <h3 className="font-heading font-bold text-xl group-hover:text-[#A7C957] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#6F756F] mt-1">{project.category}</p>
                </div>
                <span className="text-xs font-mono text-[#6F756F]">{project.year}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SERVICES BRIEF */}
      <section className="py-20 bg-[#151A17] text-[#F7F7F2] px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-5xl tracking-tight mb-16">WHAT I CAN CREATE</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <div key={s.id} className="border border-white/10 p-8 hover:border-[#A7C957] transition-all group">
                <span className="text-xs font-mono text-[#A7C957]">{s.id}</span>
                <h3 className="font-heading font-bold text-xl mt-4 mb-3 group-hover:text-[#A7C957] transition-colors">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}


