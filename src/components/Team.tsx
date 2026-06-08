"use client";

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

const team = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Chief Veterinarian",
    specialty: "Internal Medicine",
    exp: "14 yrs",
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
    photoBg: "#d4e8c0",
  },
  {
    name: "Dr. James Chen",
    role: "Veterinary Surgeon",
    specialty: "Orthopedic Surgery",
    exp: "11 yrs",
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
    photoBg: "#c8ddb0",
  },
  {
    name: "Dr. Aisha Patel",
    role: "Pet Dentist",
    specialty: "Dental & Oral Care",
    exp: "9 yrs",
    photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80",
    photoBg: "#bcd2a0",
  },
  {
    name: "Dr. Tom Erikson",
    role: "Emergency Vet",
    specialty: "Critical Care",
    exp: "12 yrs",
    photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80",
    photoBg: "#b0c890",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 gap-4">
          <div>
            <div
              className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: "#5a8a2a" }}
            >
              <PawSvg />
              Our Experts
            </div>
            <h2
              className="font-bold leading-tight"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.6rem)", color: "#1a1a1a" }}
            >
              Meet the Team
            </h2>
            <p className="text-gray-500 mt-2 text-sm max-w-md">
              Passionate professionals dedicated to keeping your pets healthy and happy.
            </p>
          </div>
          <a
            href="#"
            className="self-start lg:self-auto text-sm font-semibold border-2 px-5 py-2.5 rounded-full transition-all hover:bg-gray-50 flex items-center gap-2"
            style={{ borderColor: "#1e2d1a", color: "#1e2d1a" }}
          >
            View All Vets
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((t, i) => (
            <div
              key={i}
              className="group rounded-3xl overflow-hidden bg-gray-50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Photo */}
              <div
                className="h-56 bg-cover bg-center bg-top relative overflow-hidden"
                style={{ backgroundColor: t.photoBg, backgroundImage: `url(${JSON.stringify(t.photo)})` }}
              >
                {/* Exp badge */}
                <div
                  className="absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full text-white"
                  style={{ backgroundColor: "rgba(30,45,26,0.85)" }}
                >
                  {t.exp} exp
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-base">{t.name}</h3>
                <p className="text-xs font-semibold mt-0.5 mb-1" style={{ color: "#5a8a2a" }}>{t.role}</p>
                <p className="text-xs text-gray-400">{t.specialty}</p>

                {/* Social row */}
                <div className="flex items-center gap-2 mt-4">
                  {["M", "L", "T"].map((icon, j) => (
                    <button
                      key={j}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors"
                      style={{ backgroundColor: "#f0f0f0" }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5a8a2a")}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#f0f0f0")}
                    >
                      {icon}
                    </button>
                  ))}
                  <a
                    href="#"
                    className="ml-auto text-xs font-semibold"
                    style={{ color: "#5a8a2a" }}
                  >
                    Profile →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
