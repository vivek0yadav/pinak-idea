import React, { useState } from "react";

export default function Navbar({ brand = "MyBrand" }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white/90 backdrop-blur sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <a href="#" className="text-2xl font-bold text-slate-800">
              {brand}
            </a>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#home" className="text-slate-600 hover:text-slate-900">Home</a>
              <a href="#services" className="text-slate-600 hover:text-slate-900">Services</a>
              <a href="#about" className="text-slate-600 hover:text-slate-900">About</a>
              <a href="#contact" className="text-slate-600 hover:text-slate-900">Contact</a>
            </div>
          </div>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-4">
            <a href="#contact" className="hidden md:inline-block px-4 py-2 bg-slate-800 text-white rounded-md hover:opacity-95">
              Get Started
            </a>

            <button
              className="md:hidden p-2 rounded-md focus:outline-none"
              aria-label="Toggle menu"
              onClick={() => setOpen(!open)}
            >
              <svg className="w-6 h-6 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden ${open ? "block" : "hidden"} px-4 pb-4`}>
        <a className="block py-2 text-slate-700" href="#home">Home</a>
        <a className="block py-2 text-slate-700" href="#services">Services</a>
        <a className="block py-2 text-slate-700" href="#about">About</a>
        <a className="block py-2 text-slate-700" href="#contact">Contact</a>
        <a href="#contact" className="mt-2 inline-block px-4 py-2 bg-slate-800 text-white rounded-md">
          Get Started
        </a>
      </div>
    </nav>
  );
}
