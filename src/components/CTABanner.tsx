import { Calendar, Phone } from "lucide-react";

export default function CTABanner() {
  return (
    <section id="contact" className="py-16 lg:py-20 relative overflow-hidden" style={{ backgroundColor: "#1e2d1a" }}>
      {/* Decorative circles */}
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-10" style={{ backgroundColor: "#5a8a2a" }} />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full opacity-10" style={{ backgroundColor: "#8fc44a" }} />
      <div className="absolute top-8 left-1/2 w-24 h-24 rounded-full opacity-5" style={{ backgroundColor: "#ffffff" }} />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Paw icon */}
        <div className="flex justify-center mb-5">
          <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(143,196,74,0.2)" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#8fc44a">
              <ellipse cx="12" cy="2.5" rx="2.5" ry="2" />
              <ellipse cx="6" cy="8" rx="2" ry="2.5" />
              <ellipse cx="18" cy="8" rx="2" ry="2.5" />
              <ellipse cx="3.5" cy="14" rx="2" ry="2" />
              <ellipse cx="20.5" cy="14" rx="2" ry="2" />
              <path d="M12 10c-4 0-7 2.5-7 5.5 0 3.5 2.5 5.5 7 5.5s7-2 7-5.5C19 12.5 16 10 12 10z" />
            </svg>
          </div>
        </div>

        <h2
          className="font-bold text-white leading-tight mb-4"
          style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
        >
          Your Pet Deserves the Best.
          <br />
          <span style={{ color: "#8fc44a" }}>Start Today.</span>
        </h2>
        <p className="text-gray-400 mb-8 max-w-lg mx-auto text-sm leading-relaxed">
          Join 10,000+ happy pet parents who trust PawCare for expert veterinary care.
          First wellness exam is always free — no strings attached.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#"
            className="flex items-center justify-center gap-2 text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "#5a8a2a" }}
          >
            <Calendar size={16} />
            Book Free Exam
          </a>
          <a
            href="tel:+15551234567"
            className="flex items-center justify-center gap-2 text-sm font-semibold px-7 py-3.5 rounded-full border-2 transition-all hover:bg-white/5"
            style={{ borderColor: "rgba(255,255,255,0.3)", color: "white" }}
          >
            <Phone size={16} />
            +1 (555) 123-4567
          </a>
        </div>

        {/* Trust line */}
        <p className="mt-6 text-xs text-gray-500">
          No credit card required · Cancel anytime · Same-day appointments available
        </p>
      </div>
    </section>
  );
}
