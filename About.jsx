import React from 'react';
import PageTransition from '../components/PageTransition';
import { personal } from '../config/personal';
import { stats } from '../data/stats';
import { skillCategories } from '../data/skills';

export default function About() {
  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#6F756F]">BEHIND THE DESIGN</span>
            <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight mt-2 mb-8">
              ABOUT FAIZAN SHAIKH
            </h1>
            <p className="text-xl text-[#151A17] font-medium leading-relaxed mb-6">
              {personal.bioLong}
            </p>
            <p className="text-base text-[#6F756F] leading-relaxed space-y-4">
              My design approach focuses on clarity, visual impact, and consistency. From creating minimalist graphic assets to leveraging modern AI tools for creative exploration, I strive to build visuals that stand out and communicate effectively.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#151A17] text-[#F7F7F2] p-8 rounded-xl">
            <h3 className="font-heading font-bold text-xl mb-6 text-[#A7C957]">PORTFOLIO METRICS</h3>
            <div className="grid grid-cols-2 gap-8">
              {stats.map((s, idx) => (
                <div key={idx}>
                  <div className="font-heading font-extrabold text-4xl text-[#A7C957]">{s.value}</div>
                  <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SKILLS SECTION */}
        <section className="py-16 border-t border-[#151A17]/10">
          <h2 className="font-heading font-bold text-3xl mb-12">SKILLS & EXPERTISE</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((sc, idx) => (
              <div key={idx} className="border border-[#151A17]/10 p-6 bg-white rounded-lg">
                <h3 className="font-heading font-semibold text-lg mb-4 text-[#A7C957]">{sc.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {sc.skills.map((skill) => (
                    <span key={skill} className="text-xs bg-[#F7F7F2] border border-[#151A17]/10 px-3 py-1.5 rounded text-[#151A17]">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}


