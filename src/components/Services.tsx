"use client";
import { ArrowRight, ChevronRight } from "lucide-react";

type S = { title: string; desc: string; color: string; bg: string; url: string; };

const data: S[] = [
  { title: "Wellness Exams", desc: "Routine check-ups to keep your pet healthy.", color: "#4a7c2a", bg: "#c2d4a8", url: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500&q=80" },
  { title: "Vaccinations", desc: "Protect your pet with core and lifestyle vaccinations.", color: "#3a6e2a", bg: "#b4c89a", url: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=500&q=80" },
  { title: "Dental Care", desc: "Maintain healthy teeth and gums for a happier pet.", color: "#2e5e20", bg: "#a6bc8c", url: "https://images.unsplash.com/photo-1548767797-d8c844163c4a?w=500&q=80" },
  { title: "Surgery", desc: "Safe and advanced surgical care for your pet.", color: "#245018", bg: "#98b07e", url: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=500&q=80" },
];

export default function Services() {
  return (
    <section id="services" className="py-16 lg:py-24" style={{ backgroundColor: "#f9faf5" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          <div className="lg:w-64 xl:w-72 flex-shrink-0 lg:pt-2">
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "#5a8a2a" }}>What We Offer</p>
            <h2 className="font-bold mb-4 leading-tight" style={{ fontSize: "clamp(1.75rem,3vw,2.5rem)", color: "#1a1a1a" }}>Our Services</h2>
            <p className="text-gray-500 text-sm leading-relaxed">Comprehensive care for your pets at every stage of their lives.</p>
          </div>
          <div className="flex-1 relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {data.map((s, i) => (
                <div key={i} className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative h-44 overflow-hidden" style={{ backgroundColor: s.bg }}>
                    <div
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                      style={{ backgroundImage: `url(${JSON.stringify(s.url)})` }}
                    />
                    <div className="absolute bottom-3 left-3 w-10 h-10 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: s.color }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 2a7 7 0 1 0 0 14A7 7 0 0 0 12 2z"/>
                        <path d="M12 8v4l3 3"/>
                      </svg>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 text-sm">{s.title}</h3>
                    <p className="text-xs text-gray-500 leading-snug mb-3">{s.desc}</p>
                    <a href="#" className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#5a8a2a" }}>
                      Learn more<ArrowRight size={13}/>
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <button className="absolute -right-5 top-[90px] w-9 h-9 bg-white rounded-full shadow-lg hidden lg:flex items-center justify-center border border-gray-100 hover:shadow-xl transition-shadow">
              <ChevronRight size={16} className="text-gray-600"/>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
