import React from "react";

export default function Footer({ brand = "PinakUI" }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-900 text-slate-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <h4 className="text-lg font-bold">{brand}</h4>
          <p className="text-sm text-slate-400 mt-1">Building modern UI components with ❤️</p>
        </div>

        <div className="flex gap-8">
          <div>
            <h5 className="text-sm font-semibold text-slate-300">Quick Links</h5>
            <ul className="mt-2 space-y-1 text-slate-400">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-slate-300">Follow</h5>
            <div className="mt-2 flex items-center gap-3 text-slate-400">
              <a aria-label="Twitter" href="#" className="hover:text-white">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22 5.9c-.6.3-1.3.5-2 .6.7-.4 1.3-1 1.6-1.7-.7.5-1.5.8-2.4 1C18.5 4.8 17.5 4 16.2 4c-1.8 0-3.2 1.5-3.2 3.3 0 .3 0 .6.1.8-2.7-.1-5.1-1.4-6.7-3.4-.3.5-.5 1.1-.5 1.8 0 1.2.6 2.3 1.6 3-.6 0-1.2-.2-1.7-.5v.1c0 1.7 1.2 3.1 2.9 3.4-.3.1-.6.1-.9.1-.2 0-.4 0-.6-.1.4 1.3 1.6 2.2 3 2.2-1.1.9-2.5 1.4-4 1.4H6c1.6 1 3.5 1.6 5.5 1.6 6.6 0 10.2-5.6 10.2-10.5v-.5c.7-.5 1.3-1.2 1.8-2z"/></svg>
              </a>
              <a aria-label="Facebook" href="#" className="hover:text-white">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 10-11.5 9.9v-7H8v-3h2.5V9.2c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12H20l-1 3.9h-2.1v7A10 10 0 0022 12z"/></svg>
              </a>
              <a aria-label="Instagram" href="#" className="hover:text-white">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6a5 5 0 100 10 5 5 0 000-10zm6-3.5a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 text-slate-500 text-sm text-center py-4">
        © {year} {brand}. All rights reserved.
      </div>
    </footer>
  );
}
