import { Calendar, Play, Star } from "lucide-react";
import Image from "next/image";

const PawIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <ellipse cx="12" cy="2.5" rx="2.5" ry="2" />
    <ellipse cx="6" cy="8" rx="2" ry="2.5" />
    <ellipse cx="18" cy="8" rx="2" ry="2.5" />
    <ellipse cx="3.5" cy="14" rx="2" ry="2" />
    <ellipse cx="20.5" cy="14" rx="2" ry="2" />
    <path d="M12 10c-4 0-7 2.5-7 5.5 0 3.5 2.5 5.5 7 5.5s7-2 7-5.5C19 12.5 16 10 12 10z" />
  </svg>
);

// Emergency card
const EmergencyCard = () => (
  <div
    className="absolute bottom-6 right-4 sm:right-6 lg:right-8 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 z-10"
    style={{ minWidth: "180px", maxWidth: "220px" }}
  >
    <div
      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
      style={{ backgroundColor: "#e8f0dc" }}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#5a8a2a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </div>
    <div>
      <div className="font-bold text-sm text-gray-900">24/7 Emergency Care</div>
      <div className="text-xs text-gray-500 leading-tight">
        We're here when you need us most.
      </div>
    </div>
  </div>
);

// Avatar cluster
const Avatars = () => (
  <div className="flex items-center gap-3">
    <div className="flex -space-x-2">
      {["#d4a574", "#8b9dc3", "#c4845a", "#7a9e7e"].map((color, i) => (
        <div
          key={i}
          className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs text-white font-bold flex-shrink-0"
          style={{ backgroundColor: color, zIndex: 4 - i }}
        />
      ))}
    </div>
    <div>
      <div className="text-sm font-semibold text-gray-800">
        Trusted by 10,000+ Pet Parents
      </div>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={12}
            className="fill-current"
            style={{ color: "#f5a623" }}
          />
        ))}
        <span className="text-xs text-gray-600 ml-1">4.9 (1.2k reviews)</span>
      </div>
    </div>
  </div>
);

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden"
      style={{ backgroundColor: "#f2f4ee", minHeight: "calc(100vh - 70px)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch min-h-[calc(100vh-70px)]">
          {/* Left Content */}
          <div className="flex-1 flex flex-col justify-center py-14 lg:py-0 lg:pr-8 z-10 relative">
            {/* Badge */}
            <div
              className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-5"
              style={{ color: "#5a8a2a" }}
            >
              <PawIcon />
              Compassionate Care. Happy Pets.
            </div>

            {/* Heading */}
            <h1
              className="font-bold leading-[1.1] mb-5"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.75rem)",
                color: "#1a1a1a",
              }}
            >
              Because They Deserve
              <br />
              the{" "}
              <span style={{ color: "#5a8a2a" }}>Best Care</span>{" "}
              <span className="text-gray-400">♡</span>
            </h1>

            {/* Subtext */}
            <p className="text-gray-600 mb-8 leading-relaxed max-w-md" style={{ fontSize: "clamp(0.9rem, 1.5vw, 1.05rem)" }}>
              We provide exceptional veterinary care and heartfelt compassion to
              keep your pets healthy, happy, and thriving.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="#"
                className="flex items-center gap-2 text-white text-sm font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "#1e2d1a" }}
              >
                <Calendar size={16} />
                Book Appointment
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full border-2 transition-all duration-200 hover:bg-gray-100 active:scale-95"
                style={{ borderColor: "#1e2d1a", color: "#1e2d1a" }}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "#1e2d1a" }}
                >
                  <Play size={10} fill="white" stroke="white" />
                </div>
                Watch Our Video
              </a>
            </div>

            {/* Social Proof */}
            <Avatars />
          </div>

          {/* Right: Hero Image */}
          <div className="flex-1 relative w-full lg:min-h-full min-h-[380px]">
            {/* Decorative background blob */}
            <div
              className="absolute inset-0 rounded-tl-[80px] lg:rounded-tl-none"
              style={{ backgroundColor: "#e4ecd9" }}
            />

            {/* Main pet image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=900&q=80')",
                backgroundPosition: "center top",
              }}
            />

            {/* Gradient overlay on left side */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, #f2f4ee 0%, transparent 30%)",
              }}
            />

            {/* Emergency Care Card */}
            <EmergencyCard />
          </div>
        </div>
      </div>
    </section>
  );
}
