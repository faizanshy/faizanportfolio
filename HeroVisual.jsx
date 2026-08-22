import React from 'react';

export default function HeroVisual() {
  return (
    <div className="relative w-full h-[450px] md:h-[550px] flex items-center justify-center p-4">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 border border-[#151A17]/10 rounded-xl bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />

      {/* Layer 1: Base Poster Card */}
      <div className="absolute w-[260px] md:w-[320px] h-[360px] md:h-[440px] bg-[#151A17] text-[#F7F7F2] p-6 rounded-lg shadow-2xl -rotate-6 transition-transform hover:rotate-0 duration-500 flex flex-col justify-between border border-white/10">
        <div className="flex justify-between items-start text-xs text-[#A7C957] font-mono">
          <span>FAIZAN SHAIKH</span>
          <span>©2026</span>
        </div>
        <div>
          <h3 className="font-heading text-3xl font-bold leading-none tracking-tighter mb-2">
            DESIGN<br />THAT<br />MOVES.
          </h3>
          <p className="text-xs text-gray-400">Visual Identity • Digital Content</p>
        </div>
        <div className="w-full h-1 bg-[#A7C957]" />
      </div>

      {/* Layer 2: Overlapping Mockup Card */}
      <div className="absolute w-[240px] md:w-[300px] h-[180px] md:h-[220px] bg-white p-4 rounded-lg shadow-xl rotate-6 transition-transform hover:rotate-0 duration-500 border border-[#151A17]/10 flex flex-col justify-between translate-x-8 translate-y-12">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="my-auto text-center font-heading font-semibold text-sm text-[#151A17]">
          UI & CREATIVE SYSTEM
        </div>
        <div className="flex justify-between items-center text-[10px] text-gray-500 border-t pt-2">
          <span>AI-Assisted Workflow</span>
          <span className="text-[#A7C957] font-bold">100% QUALITY</span>
        </div>
      </div>

      {/* Floating Badge */}
      <div className="absolute top-10 right-8 bg-[#A7C957] text-[#151A17] font-heading font-bold text-xs uppercase px-4 py-2 rounded-full shadow-lg border border-[#151A17]/20 -rotate-12 animate-pulse">
        Digital Creative
      </div>
    </div>
  );
}


