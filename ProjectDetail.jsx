import React from 'react';
import { useParams, Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="pt-32 text-center min-h-[60vh]">
        <h2 className="text-2xl font-bold">Project Not Found</h2>
        <Link to="/work" className="text-sm underline mt-4 inline-block">Back to Work</Link>
      </div>
    );
  }

  return (
    <PageTransition>
      <article className="pt-32 pb-24 px-6 md:px-12 max-w-5xl mx-auto">
        <Link to="/work" className="text-xs uppercase tracking-widest text-[#6F756F] hover:text-[#151A17] mb-8 inline-block">
          ← Back to All Projects
        </Link>

        <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight mb-8">{project.title}</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-[#151A17]/10 mb-12 text-sm">
          <div>
            <span className="block text-xs text-[#6F756F] uppercase">Category</span>
            <span className="font-semibold">{project.category}</span>
          </div>
          <div>
            <span className="block text-xs text-[#6F756F] uppercase">Year</span>
            <span className="font-semibold">{project.year}</span>
          </div>
          <div>
            <span className="block text-xs text-[#6F756F] uppercase">Role</span>
            <span className="font-semibold">{project.role}</span>
          </div>
          <div>
            <span className="block text-xs text-[#6F756F] uppercase">Tools</span>
            <span className="font-semibold">{project.tools.join(", ")}</span>
          </div>
        </div>

        <div className="aspect-[16/9] w-full bg-gray-200 rounded-lg overflow-hidden mb-16">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        </div>

        <div className="space-y-12 max-w-3xl">
          <section>
            <h2 className="font-heading font-bold text-2xl mb-4">Overview</h2>
            <p className="text-lg text-[#6F756F] leading-relaxed">{project.description}</p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-2xl mb-4">The Challenge</h2>
            <p className="text-lg text-[#6F756F] leading-relaxed">{project.challenge}</p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-2xl mb-4">Creative Direction</h2>
            <p className="text-lg text-[#6F756F] leading-relaxed">{project.direction}</p>
          </section>
        </div>

        <div className="mt-20 pt-12 border-t border-[#151A17]/10 flex justify-between items-center">
          <span className="text-xs uppercase tracking-widest text-[#6F756F]">End of Case Study</span>
          <Link to="/work" className="font-heading font-bold text-lg hover:text-[#A7C957] transition-colors">
            Next Project →
          </Link>
        </div>
      </article>
    </PageTransition>
  );
}


