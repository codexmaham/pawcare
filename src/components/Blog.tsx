import { ArrowRight } from "lucide-react";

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

const posts = [
  {
    tag: "Nutrition",
    tagColor: "#4a7c2a",
    tagBg: "#e8f0dc",
    title: "The Best Foods to Keep Your Dog Healthy in Every Life Stage",
    excerpt: "From puppyhood to senior years, your dog's nutritional needs change dramatically. Here's what our vets recommend at each stage.",
    author: "Dr. Sarah Mitchell",
    date: "May 28, 2026",
    readTime: "5 min read",
    photo: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80",
    photoBg: "#c2d4a8",
    featured: true,
  },
  {
    tag: "Dental Care",
    tagColor: "#2e5e20",
    tagBg: "#ddeecb",
    title: "Why Pet Dental Health Is More Important Than You Think",
    excerpt: "80% of dogs show signs of dental disease by age 3. Learn how to prevent it and when to see a vet.",
    author: "Dr. Aisha Patel",
    date: "May 14, 2026",
    readTime: "4 min read",
    photo: "https://images.unsplash.com/photo-1548767797-d8c844163c4a?w=600&q=80",
    photoBg: "#b4c89a",
    featured: false,
  },
  {
    tag: "Wellness",
    tagColor: "#3a6e2a",
    tagBg: "#d5e8c0",
    title: "Signs Your Cat Is Stressed — And What You Can Do About It",
    excerpt: "Cats hide discomfort well. Discover the subtle behavioral changes that may signal stress or illness.",
    author: "Dr. James Chen",
    date: "Apr 30, 2026",
    readTime: "6 min read",
    photo: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=600&q=80",
    photoBg: "#a6bc8c",
    featured: false,
  },
];

export default function Blog() {
  const [featured, ...rest] = posts;

  return (
    <section id="blog" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 gap-4">
          <div>
            <div
              className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: "#5a8a2a" }}
            >
              <PawSvg />
              Pet Care Tips
            </div>
            <h2
              className="font-bold leading-tight"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.6rem)", color: "#1a1a1a" }}
            >
              From Our Blog
            </h2>
            <p className="text-gray-500 mt-2 text-sm">Expert advice to help your pets live longer, happier lives.</p>
          </div>
          <a
            href="#"
            className="self-start lg:self-auto flex items-center gap-2 text-sm font-semibold transition-colors"
            style={{ color: "#5a8a2a" }}
          >
            View All Articles <ArrowRight size={15} />
          </a>
        </div>

        {/* Grid: featured + 2 smaller */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured large card */}
          <div className="lg:col-span-2 group rounded-3xl overflow-hidden bg-gray-50 hover:shadow-lg transition-all duration-300">
            <div
              className="h-64 lg:h-80 bg-cover bg-center group-hover:scale-[1.02] transition-transform duration-500 origin-center"
              style={{
                backgroundColor: featured.photoBg,
                backgroundImage: `url(${JSON.stringify(featured.photo)})`,
              }}
            />
            <div className="p-7">
              <span
                className="text-xs font-bold px-3 py-1 rounded-full"
                style={{ backgroundColor: featured.tagBg, color: featured.tagColor }}
              >
                {featured.tag}
              </span>
              <h3 className="font-bold text-gray-900 text-xl mt-3 mb-2 leading-snug group-hover:text-green-800 transition-colors">
                {featured.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{featured.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span className="font-medium text-gray-600">{featured.author}</span>
                <span>{featured.date} · {featured.readTime}</span>
              </div>
            </div>
          </div>

          {/* Two smaller cards */}
          <div className="flex flex-col gap-6">
            {rest.map((p, i) => (
              <div
                key={i}
                className="group rounded-3xl overflow-hidden bg-gray-50 hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div
                  className="h-36 bg-cover bg-center group-hover:scale-[1.02] transition-transform duration-500 origin-center"
                  style={{
                    backgroundColor: p.photoBg,
                    backgroundImage: `url(${JSON.stringify(p.photo)})`,
                  }}
                />
                <div className="p-5 flex-1 flex flex-col">
                  <span
                    className="text-xs font-bold px-2.5 py-0.5 rounded-full self-start mb-2"
                    style={{ backgroundColor: p.tagBg, color: p.tagColor }}
                  >
                    {p.tag}
                  </span>
                  <h3 className="font-bold text-gray-900 text-sm leading-snug mb-1 flex-1 group-hover:text-green-800 transition-colors">
                    {p.title}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-gray-400 mt-2">
                    <span className="font-medium text-gray-500">{p.author}</span>
                    <span>{p.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
