import React, { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  function validate() {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required.";
    if (!form.email.trim()) err.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email.";
    if (!form.message.trim()) err.message = "Message is required.";
    return err;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(null);
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length) return;

    try {
      setStatus("sending");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Network response not ok");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-12">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-semibold text-slate-900">Get in touch</h3>
        <p className="text-slate-600 mt-1">Tell us about your project — we’ll get back within 1 business day.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={`mt-1 block w-full rounded-md border px-3 py-2 focus:ring-2 focus:ring-slate-300 ${
                errors.name ? "border-rose-500" : "border-slate-200"
              }`}
              placeholder="Your full name"
            />
            {errors.name && <p className="text-rose-600 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`mt-1 block w-full rounded-md border px-3 py-2 focus:ring-2 focus:ring-slate-300 ${
                errors.email ? "border-rose-500" : "border-slate-200"
              }`}
              placeholder="you@example.com"
              type="email"
            />
            {errors.email && <p className="text-rose-600 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Message</label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows="4"
              className={`mt-1 block w-full rounded-md border px-3 py-2 focus:ring-2 focus:ring-slate-300 ${
                errors.message ? "border-rose-500" : "border-slate-200"
              }`}
              placeholder="Tell us about your project..."
            />
            {errors.message && <p className="text-rose-600 text-sm mt-1">{errors.message}</p>}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center px-4 py-2 bg-slate-800 text-white rounded-md hover:opacity-95"
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
            {status === "success" && <p className="text-green-600">Thanks — we’ll reply soon.</p>}
            {status === "error" && <p className="text-rose-600">Something went wrong. Try again.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
