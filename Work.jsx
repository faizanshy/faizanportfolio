import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import { projects } from '../data/projects';

export default function Work() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Brand Identity", "Social Media Design", "Digital Branding", "UI / Visual Design"];

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight mb-4">PORTFOLIO</h1>
        <p className="text-[#6F756F] max-w-xl text-lg mb-12">Visual identities, digital designs, social content, and experimental creative workflows.</p>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-4 mb-16 pb-4 border-b border-[#151A17]/10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs uppercase tracking-widest px-4 py-2 transition-all ${
                filter === cat
                  ? 'bg-[#151A17] text-[#F7F7F2] font-semibold'
                  : 'text-[#6F756F] hover:text-[#151A17]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {filteredProjects.map((project) => (
            <Link
              key={project.id}
              to={`/work/${project.slug}`}
              data-cursor="OPEN"
              className="group block"
            >
              <div className="overflow-hidden rounded-lg bg-gray-200 aspect-[16/10] mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="font-heading font-bold text-2xl group-hover:text-[#A7C957] transition-colors">{project.title}</h3>
                  <p className="text-xs text-[#6F756F] mt-1">{project.category}</p>
                </div>
                <span className="text-xs font-mono text-[#6F756F]">{project.year}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}


