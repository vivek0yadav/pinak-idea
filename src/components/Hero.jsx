import React from "react";

export default function Hero() {
  return (
    <section id="home" className="py-16">
      <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-2 items-center">
        <div className="fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Build beautiful apps faster.
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-xl">
            Modern UI components, responsive layouts, and a developer-friendly structure — all built with React and TailwindCSS to help you ship faster.
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href="#contact"
              className="inline-block px-5 py-3 bg-slate-800 text-white rounded-md shadow hover:opacity-95"
            >
              Start a Project
            </a>
            <a
              href="#services"
              className="inline-block px-5 py-3 border border-slate-200 rounded-md text-slate-700 hover:bg-slate-50"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          {/* Illustration placeholder (replace with image or SVG) */}
          <div className="w-full max-w-md `aspect-4/3` `bg-gradient-to-tr` from-slate-100 to-white rounded-xl shadow-md flex items-center justify-center">
            <img
              src="https://mir-s3-cdn-cf.behance.net/project_modules/hd/ed7986106983825.5f9c37736849c.jpg"
              alt="illustration"
              className="w-[220px] h-40 rounded-xl object-cover"
            />

          </div>
        </div>
      </div>
    </section>
  );
}
