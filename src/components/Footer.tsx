"use client";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const LogoIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="20" fill="#4a7c2a" opacity="0.3" />
    <path d="M20 30c-1-1-10-7-10-13a6 6 0 0112 0 6 6 0 0112 0c0 6-9 12-10 13h-4z" fill="white" opacity="0.9" />
    <circle cx="14" cy="12" r="2.5" fill="white" opacity="0.7" />
    <circle cx="26" cy="12" r="2.5" fill="white" opacity="0.7" />
    <circle cx="10" cy="17" r="2" fill="white" opacity="0.7" />
    <circle cx="30" cy="17" r="2" fill="white" opacity="0.7" />
  </svg>
);

const links = {
  Services: ["Wellness Exams", "Vaccinations", "Dental Care", "Surgery", "Emergency Care", "Lab & Diagnostics"],
  "About Us": ["Our Story", "Meet the Team", "Our Facility", "Careers", "Blog", "Press"],
  Support: ["Book Appointment", "Patient Portal", "Insurance", "FAQs", "Contact Us", "Referrals"],
};

const socialIcons = [
  {
    label: "Facebook",
    path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  },
  {
    label: "Instagram",
    path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z",
  },
  {
    label: "Twitter",
    path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
  },
  {
    label: "YouTube",
    path: "M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z",
  },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#111a0f" }}>
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <LogoIcon />
              <div>
                <div className="text-white font-bold text-xl">PawCare</div>
                <div className="text-xs tracking-widest" style={{ color: "#5a8a2a", fontSize: "9px" }}>
                  ANIMAL CARE. ALWAYS THERE.
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              Providing compassionate, expert veterinary care to pets and their families since 2008.
              Your pet&apos;s health is our highest calling.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              {[
                { Icon: MapPin, text: "123 Paw Street, Portland, OR 97201" },
                { Icon: Phone, text: "+1 (555) 123-4567" },
                { Icon: Mail, text: "hello@pawcare.com" },
                { Icon: Clock, text: "Mon–Sat 8am–8pm · Sun 9am–5pm" },
              ].map(({ Icon, text }, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-gray-400">
                  <Icon size={14} className="flex-shrink-0 mt-0.5" style={{ color: "#5a8a2a" }} />
                  {text}
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-7">
              {socialIcons.map((s, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{ backgroundColor: "rgba(90,138,42,0.15)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5a8a2a")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(90,138,42,0.15)")}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8fc44a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-white font-semibold mb-4 text-sm">{heading}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div
          className="mt-14 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6"
          style={{ backgroundColor: "rgba(90,138,42,0.12)", border: "1px solid rgba(90,138,42,0.2)" }}
        >
          <div className="flex-1">
            <h4 className="text-white font-semibold mb-1">Stay in the loop</h4>
            <p className="text-sm text-gray-400">Monthly pet health tips, seasonal reminders, and clinic news — no spam, ever.</p>
          </div>
          <div className="flex w-full sm:w-auto gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 sm:w-56 text-sm px-4 py-2.5 rounded-full outline-none text-white placeholder-gray-500 focus:ring-2"
              style={{
                backgroundColor: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            />
            <button
              className="text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:opacity-90 flex-shrink-0"
              style={{ backgroundColor: "#5a8a2a" }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t px-4 sm:px-6 lg:px-8 py-5"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <span>© 2026 PawCare Veterinary Clinic. All rights reserved.</span>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Accessibility", "Cookie Settings"].map((l) => (
              <a key={l} href="#" className="hover:text-gray-300 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
