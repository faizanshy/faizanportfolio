import React, { useState } from 'react';
import PageTransition from '../components/PageTransition';
import { personal } from '../config/personal';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', projectType: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-5xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#6F756F]">LET'S CONNECT</span>
        <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight mt-2 mb-4">HAVE AN IDEA?</h1>
        <h2 className="font-heading font-bold text-3xl md:text-5xl text-[#A7C957] mb-8">LET'S MAKE IT VISUAL.</h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mt-12">
          <div className="md:col-span-5 space-y-6">
            <p className="text-[#6F756F] leading-relaxed">
              Have a brand, campaign, social media project or digital idea? Let's turn it into something visually memorable.
            </p>
            <div>
              <span className="text-xs uppercase text-[#6F756F] block">Direct Email</span>
              <a href={`mailto:${personal.email}`} className="font-heading font-bold text-lg hover:text-[#A7C957] transition-colors">
                {personal.email}
              </a>
            </div>
            <div>
              <span className="text-xs uppercase text-[#6F756F] block">Location</span>
              <span className="font-semibold">{personal.location}</span>
            </div>
          </div>

          <div className="md:col-span-7 bg-white p-8 border border-[#151A17]/10 rounded-xl">
            {submitted ? (
              <div className="p-8 text-center space-y-4">
                <h3 className="font-heading font-bold text-2xl text-[#151A17]">Thank You!</h3>
                <p className="text-sm text-[#6F756F]">Your message has been received. Note: To send emails directly from this form, integrate Formspree or EmailJS in `Contact.jsx`.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs uppercase font-semibold text-[#6F756F] mb-2">Your Name</label>
                  <input
                    required
                    type="text"
                    className="w-full p-3 border border-[#151A17]/10 rounded text-sm focus:outline-none focus:border-[#151A17]"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-semibold text-[#6F756F] mb-2">Email Address</label>
                  <input
                    required
                    type="email"
                    className="w-full p-3 border border-[#151A17]/10 rounded text-sm focus:outline-none focus:border-[#151A17]"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-semibold text-[#6F756F] mb-2">Project Type</label>
                  <input
                    type="text"
                    className="w-full p-3 border border-[#151A17]/10 rounded text-sm focus:outline-none focus:border-[#151A17]"
                    placeholder="Branding, Social Media, UI Design..."
                    value={formData.projectType}
                    onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-semibold text-[#6F756F] mb-2">Message</label>
                  <textarea
                    required
                    rows="4"
                    className="w-full p-3 border border-[#151A17]/10 rounded text-sm focus:outline-none focus:border-[#151A17]"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#151A17] text-[#F7F7F2] font-semibold text-xs uppercase tracking-widest hover:bg-[#A7C957] hover:text-[#151A17] transition-colors"
                >
                  Send Message ↗
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}


