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

const checks = [
  "Board-certified veterinarians with 10+ years experience",
  "State-of-the-art diagnostic equipment",
  "Personalized treatment plans for every pet",
  "Transparent pricing with no hidden fees",
  "Follow-up care and ongoing wellness support",
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: image collage */}
          <div className="relative h-[420px] lg:h-[520px]">
            {/* Main image */}
            <div
              className="absolute left-0 top-0 w-[62%] h-[75%] rounded-3xl bg-cover bg-center shadow-xl"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=600&q=80')",
                backgroundColor: "#c2d4a8",
              }}
            />
            {/* Secondary image */}
            <div
              className="absolute right-0 bottom-0 w-[55%] h-[60%] rounded-3xl bg-cover bg-center shadow-xl border-4 border-white"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=600&q=80')",
                backgroundColor: "#b4c89a",
              }}
            />
            {/* Floating badge */}
            <div
              className="absolute left-4 bottom-10 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3"
              style={{ zIndex: 10 }}
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "#e8f0dc" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5a8a2a" strokeWidth="2" strokeLinecap="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-sm text-gray-900">AAHA Accredited</div>
                <div className="text-xs text-gray-500">Highest standards of care</div>
              </div>
            </div>
            {/* Decorative circle */}
            <div
              className="absolute -top-6 -left-6 w-24 h-24 rounded-full opacity-20"
              style={{ backgroundColor: "#5a8a2a" }}
            />
            <div
              className="absolute -bottom-4 right-10 w-14 h-14 rounded-full opacity-10"
              style={{ backgroundColor: "#1e2d1a" }}
            />
          </div>

          {/* Right: content */}
          <div>
            <div
              className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-4"
              style={{ color: "#5a8a2a" }}
            >
              <PawSvg />
              About PawCare
            </div>
            <h2
              className="font-bold leading-tight mb-5"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.6rem)", color: "#1a1a1a" }}
            >
              Dedicated to Your Pet&apos;s Health &amp; Happiness
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6 text-sm lg:text-base">
              At PawCare, we believe every animal deserves the same level of compassionate,
              expert care that we&apos;d want for our own families. Founded in 2008, our clinic
              has grown into a trusted community cornerstone — combining cutting-edge medicine
              with genuine warmth.
            </p>

            {/* Checklist */}
            <ul className="space-y-3 mb-8">
              {checks.map((c, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: "#e8f0dc" }}
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#5a8a2a" strokeWidth="3" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-sm text-gray-600">{c}</span>
                </li>
              ))}
            </ul>

            <a
              href="#"
              className="inline-flex items-center gap-2 text-white text-sm font-semibold px-6 py-3 rounded-full transition-all hover:opacity-90 active:scale-95"
              style={{ backgroundColor: "#1e2d1a" }}
            >
              Learn Our Story
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
