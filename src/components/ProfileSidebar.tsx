"use client";

import { Download } from 'lucide-react';

const navSections = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'experience', label: 'Organization & Work Experience' },
  { id: 'project-event', label: 'Project Event' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'featured-projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function ProfileSidebar() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col items-center md:items-start gap-6 w-full max-w-[300px] mx-auto md:mx-0">
      {/* Profile photo — round, left-aligned with the links below */}
      <div className="flex flex-col items-center md:items-start gap-4 animate-fade-up delay-0">
        <div className="w-[230px] h-[230px] md:w-[260px] md:h-[260px] md:ml-5 rounded-full overflow-hidden border border-white/10 bg-[#111]">
          <img
            src="/images/image(4).webp"
            alt="Muhammad Dzaki Abrar"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <p className="w-[230px] md:w-[260px] md:ml-5 text-center font-mono text-[10.5px] tracking-[0.18em] uppercase text-white/45">English · Indonesian</p>
      </div>

      {/* Download CV */}
      <a
        href="/cv.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-white/75 hover:text-black hover:bg-white hover:border-white transition-colors animate-fade-up delay-150"
      >
        <Download size={14} className="group-hover:translate-y-0.5 transition-transform" />
        Download CV
      </a>

      {/* Sidebar Navigation — tiap item stagger */}
      <nav className="hidden md:flex w-full flex-col gap-0.5 pt-5 border-t border-white/10">
        {navSections.map((section, i) => (
          <button
            key={section.id}
            onClick={() => scrollTo(section.id)}
            style={{ animationDelay: `${350 + i * 50}ms` }}
            className="group flex items-center gap-3 text-left text-white/40 hover:text-white text-[13px] py-2 transition-colors cursor-pointer animate-fade-up"
          >
            <span className="text-white/20 group-hover:text-[#d6a56a] transition-colors">—</span>
            {section.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
