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

const steps = [
  {
    step: "01",
    title: "Book an Appointment",
    desc: "Schedule online or call us. Choose a time that works for you — same-day slots often available.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "Visit Our Clinic",
    desc: "Bring your pet in and meet our friendly team. We make every visit calm and stress-free.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Get Expert Care",
    desc: "Our vets perform a thorough examination and discuss a personalized care plan with you.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    step: "04",
    title: "Ongoing Wellness",
    desc: "We follow up to track your pet's progress and keep them thriving year-round.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 lg:py-28" style={{ backgroundColor: "#f2f4ee" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-4"
            style={{ color: "#5a8a2a" }}
          >
            <PawSvg />
            Simple Process
          </div>
          <h2
            className="font-bold leading-tight"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.6rem)", color: "#1a1a1a" }}
          >
            How It Works
          </h2>
          <p className="text-gray-500 mt-3 max-w-md mx-auto text-sm">
            Getting the best care for your pet is easy. Here&apos;s what to expect from your first visit.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-10 left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] h-px"
            style={{ backgroundColor: "#c8d8b4", top: "40px" }}
          />

          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center relative">
              {/* Step number bubble */}
              <div className="relative mb-5 z-10">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: "#1e2d1a" }}
                >
                  {s.icon}
                </div>
                <span
                  className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shadow"
                  style={{ backgroundColor: "#5a8a2a" }}
                >
                  {s.step}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-white text-sm font-semibold px-8 py-3.5 rounded-full transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "#5a8a2a" }}
          >
            Book Your First Visit — It&apos;s Free
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
