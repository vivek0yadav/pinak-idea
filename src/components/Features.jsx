import React from "react";

const items = [
  {
    title: "Fast Setup",
    desc: "Start quickly with pre-made components and clean structure.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    title: "Responsive",
    desc: "Designs that look great on mobile and desktop by default.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7h18M3 12h18M3 17h18" />
      </svg>
    ),
  },
  {
    title: "Accessible",
    desc: "Semantic markup and focus states for better usability.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2l4 7-4 7-4-7 4-7z" />
      </svg>
    ),
  },

  // ⭐ NEW FEATURES BELOW (unchanged structure)
  {
    title: "Problem Solving",
    desc: "Approach every challenge with logic, clarity, and effective solutions.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Clean Code",
    desc: "Readable, maintainable, and scalable code practices for long-term quality.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    ),
  },
  {
    title: "Customer Satisfaction",
    desc: "Focused on delivering high-quality work that meets user needs and expectations.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-9m-9 9L3 5m9 9v6" />
      </svg>
    ),
  },
];


export default function Features() {
  return (
    <section id="services" className="py-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-slate-900">What we offers</h2>
          <p className="mt-2 text-slate-600">Small, focused components that compose into production-ready pages.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-slate-50 text-slate-800">{item.icon}</div>
                <div>
                  <h3 className="text-lg font-medium text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-slate-600">{item.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
