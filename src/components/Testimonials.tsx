"use client";
import { useState } from "react";

const PawSvg = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <ellipse cx="12" cy="2.5" rx="2.5" ry="2" />
    <ellipse cx="6" cy="8" rx="2" ry="2.5" />
    <ellipse cx="18" cy="8" rx="2" ry="2.5" />
    <ellipse cx="3.5" cy="14" rx="2" ry="2" />
    <ellipse cx="20.5" cy="14" rx="2" ry="2" />
    <path d="M12 10c-4 0-7 2.5-7 5.5 0 3.5 2.5 5.5 7 5.5s7-2 7-5.5C19 12.5 16 10 12 10z" />
  </svg>
);

const Stars = ({ n = 5 }: { n?: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < n ? "#f5a623" : "#e0e0e0"}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ))}
  </div>
);

const reviews = [
  {
    name: "Emily Rodriguez",
    pet: "Golden Retriever owner",
    avatar: "#d4a574",
    initial: "E",
    stars: 5,
    text: "PawCare has been an absolute blessing for our Max. The team is incredibly knowledgeable and so gentle with him. Every visit feels like seeing old friends — they truly care about the animals in their charge.",
  },
  {
    name: "Michael Thompson",
    pet: "Cat parent × 3",
    avatar: "#8b9dc3",
    initial: "M",
    stars: 5,
    text: "I was nervous taking all three of my cats in at once, but the staff handled everything flawlessly. The facility is spotless, modern, and the vets took time to explain every detail of the exam. Couldn't ask for more.",
  },
  {
    name: "Priya Sharma",
    pet: "Labrador owner",
    avatar: "#b08870",
    initial: "P",
    stars: 5,
    text: "When Bruno had an emergency at 2am, PawCare's team was calm, fast, and professional. They kept me updated the whole night. He's fully recovered now thanks to their expertise. Forever grateful.",
  },
  {
    name: "James Park",
    pet: "Rabbit & guinea pig parent",
    avatar: "#7a9e7e",
    initial: "J",
    stars: 5,
    text: "Not every vet sees exotic pets, but Dr. Patel is fantastic with my bunnies and guinea pigs. She's patient, thorough, and clearly loves all animals — not just dogs and cats.",
  },
  {
    name: "Sarah Liu",
    pet: "French Bulldog owner",
    avatar: "#c48080",
    initial: "S",
    stars: 5,
    text: "Biscuit had a difficult surgery and Dr. Chen was phenomenal. He explained everything beforehand, called after, and the whole recovery process was smooth. The follow-up care is exceptional.",
  },
  {
    name: "Carlos Mendez",
    pet: "Mixed breed rescue dad",
    avatar: "#9b8ec4",
    initial: "C",
    stars: 5,
    text: "From the moment I adopted Luna from the shelter, PawCare helped me navigate everything. Vaccinations, spay surgery, nutrition advice — they've been a genuine partner in her health journey.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const visibleCount = 3;
  const shown = reviews.slice(active, active + visibleCount);

  return (
    <section id="testimonials" className="py-20 lg:py-28" style={{ backgroundColor: "#f2f4ee" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 gap-4">
          <div>
            <div
              className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: "#5a8a2a" }}
            >
              <PawSvg />
              Testimonials
            </div>
            <h2
              className="font-bold leading-tight"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.6rem)", color: "#1a1a1a" }}
            >
              What Pet Parents Say
            </h2>
            <p className="text-gray-500 mt-2 text-sm">Real stories from real families we&apos;ve had the joy of serving.</p>
          </div>

          {/* Nav dots */}
          <div className="flex items-center gap-2">
            {Array.from({ length: reviews.length - visibleCount + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="rounded-full transition-all"
                style={{
                  width: active === i ? "28px" : "10px",
                  height: "10px",
                  backgroundColor: active === i ? "#5a8a2a" : "#c8d8b4",
                }}
              />
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((r, i) => (
            <div
              key={r.name}
              className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4"
              style={i === 0 ? { borderTop: "3px solid #5a8a2a" } : {}}
            >
              {/* Quote icon */}
              <svg width="32" height="32" viewBox="0 0 24 24" fill="#e8f0dc">
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
              </svg>

              <p className="text-gray-600 text-sm leading-relaxed flex-1">&ldquo;{r.text}&rdquo;</p>

              <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ backgroundColor: r.avatar }}
                >
                  {r.initial}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-gray-900 truncate">{r.name}</div>
                  <div className="text-xs text-gray-400">{r.pet}</div>
                </div>
                <Stars n={r.stars} />
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-gray-500">
          <Stars n={5} />
          <span><strong className="text-gray-800">4.9 / 5.0</strong> from 1,200+ verified reviews</span>
          <span className="hidden sm:inline text-gray-300">|</span>
          <span>Google · Yelp · Zocdoc</span>
        </div>
      </div>
    </section>
  );
}
