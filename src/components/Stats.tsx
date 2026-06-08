const stats = [
  { value: "10,000+", label: "Happy Pet Parents" },
  { value: "15+", label: "Years of Experience" },
  { value: "98%", label: "Patient Satisfaction" },
  { value: "24/7", label: "Emergency Support" },
];

export default function Stats() {
  return (
    <section style={{ backgroundColor: "#1e2d1a" }} className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col items-center">
              <span
                className="font-bold text-4xl lg:text-5xl mb-1"
                style={{ color: "#8fc44a" }}
              >
                {s.value}
              </span>
              <span className="text-sm text-gray-400 tracking-wide">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
