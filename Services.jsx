import React from 'react';
import PageTransition from '../components/PageTransition';
import { services } from '../data/services';

export default function Services() {
  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight mb-4">SERVICES</h1>
        <p className="text-[#6F756F] text-lg max-w-2xl mb-16">High-end design services tailored for modern brands, businesses, and visual communication needs.</p>

        <div className="space-y-6">
          {services.map((s) => (
            <div key={s.id} className="p-8 border border-[#151A17]/10 bg-white rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:border-[#A7C957] transition-colors">
              <div className="flex items-start space-x-6">
                <span className="font-mono text-sm text-[#A7C957] font-bold">{s.id}</span>
                <div>
                  <h3 className="font-heading font-bold text-2xl">{s.title}</h3>
                  <p className="text-sm text-[#6F756F] max-w-2xl mt-2">{s.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}


