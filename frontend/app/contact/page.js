"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import PageHero from "../components/PageHero";

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <PageHero
        eyebrow="NIAC Secretariat"
        title="Contact Us"
        subtitle="Reach the Nepal International ADR Center Secretariat in Kathmandu for arbitration filings, mediation inquiries, and institutional partnerships."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      {/* Contact Us */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <h2 className="relative text-[#0B1D48] inline-block after:content-[''] mb-8 after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-1.5 after:bg-[#C9A961] after:rounded-full">
          Kathmandu Secretariat
        </h2>
        {/* Tab: Kathmandu Office */}
        <div>
          <div className="flex border-b border-slate-200 bg-[#F6F7FA] mb-8">
            <span className="px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-white border-b-2 border-[#C9A961] bg-[#081433]">
              Kathmandu Office
            </span>
          </div>

          {/* Row 1: Image / Map / Contact Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Image */}
            <div className="overflow-hidden border border-slate-200 bg-slate-50">
              <img
                src="/images/contact-page-image.jpeg"
                alt="NIAC Kathmandu Office"
                className="w-full h-full min-h-[260px] object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/screen.png";
                }}
              />
            </div>

            {/* Google Map */}
            <div className="overflow-hidden border border-slate-200">
              <iframe
                title="NIAC location map"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d220.79660034471283!2d85.32842763827327!3d27.694256489686484!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19a4b1f5a3a5%3A0x20634b5fe727d535!2sNiraula%20Law%20Chamber%20%26%20Co!5e0!3m2!1sen!2snp!4v1779967553121!5m2!1sen!2snp"
                width="100%"
                height="330"
                className="border-0 w-full h-full min-h-[300px]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Contact Details */}
            <div className="relative p-8 sm:p-10 text-white flex flex-col justify-center bg-[#081433] border-t-[3px] border-t-[#C9A961]">
              <div className="relative z-10">
                <h4 className="font-serif font-semibold text-xl text-white mb-6">Contact Details</h4>
                <ul className="space-y-5">
                  <li className="flex gap-3">
                    <span className="mt-0.5 shrink-0 text-[#C9A961]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    </span>
                    <span className="text-sm text-white/90 leading-relaxed">House no. 163, Pragati Marg, Hanumansthan, Anamnagar, Kathmandu-29</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-0.5 shrink-0 text-[#C9A961]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    </span>
                    <a href="tel:+977015705609" className="text-sm text-white/90 hover:text-[#F2D58B] transition-colors">+977 01 5705609</a>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-0.5 shrink-0 text-[#C9A961]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    </span>
                    <div className="text-sm text-white/90">
                      <a href="mailto:niacadrweek@gmail.com" className="hover:text-[#F2D58B] hover:underline block">niacadrweek@gmail.com</a>
                      <a href="mailto:adrcenter@niac.asia" className="hover:text-[#F2D58B] hover:underline">adrcenter@niac.asia</a>
                    </div>
                  </li>
                </ul>
                {/* Social */}
                <div className="flex gap-3 mt-8 pt-6 border-t border-white/15">
                  <a href="https://www.facebook.com/niac.asia" target="_blank" rel="noopener noreferrer" aria-label="NIAC on Facebook" className="w-8 h-8 flex items-center justify-center border border-white/30 rounded-full hover:bg-[#C9A961] hover:border-[#C9A961] hover:text-[#081433] transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  </a>
                  <a href="https://www.linkedin.com/company/nepal-international-adr-center" target="_blank" rel="noopener noreferrer" aria-label="NIAC on LinkedIn" className="w-8 h-8 flex items-center justify-center border border-white/30 rounded-full hover:bg-[#C9A961] hover:border-[#C9A961] hover:text-[#081433] transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Feedback Form + Your Contact */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Feedback Form */}
            <div className="lg:col-span-8">
              <h2 className="relative text-[#0B1D48] inline-block after:content-[''] mb-8 after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-1.5 after:bg-[#C9A961] after:rounded-full">
                Feedback Form
              </h2>
              <ContactForm />
            </div>

            {/* Your Contact */}
            <div className="lg:col-span-4">
              <h4 className="font-serif font-semibold text-xl text-[#0B1D48] mb-6">Your Secretariat Contacts</h4>
              <div className="space-y-6">
                {staff.map((person) => (
                  <div key={person.name} className="flex gap-4 p-4 border border-slate-200 bg-[#FAFBFD]">
                    <div className="w-[88px] h-[88px] shrink-0 overflow-hidden bg-slate-100 border border-slate-200">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/niac-logo.png";
                        }}
                      />
                    </div>
                    <div className="min-w-0">
                      <h5 className="font-semibold text-sm text-[#0B1D48]">{person.name}</h5>
                      <p className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#9F8320] mb-2">{person.title}</p>
                      <a href={`mailto:${person.email}`} className="text-[13px] text-slate-600 hover:text-[#0B1D48] hover:underline break-all">
                        {person.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#081433] border-t border-[#C9A961]/30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-serif text-xl sm:text-2xl font-semibold text-white">
              Looking for an Accessible and Credible ADR Institution?
            </p>
            <p className="text-sm text-white/75 mt-1">
              Schedule a consultation with the NIAC Secretariat or review our institutional fee schedule.
            </p>
          </div>
          <Link
            href="/appointments"
            className="inline-flex items-center gap-2 bg-[#C9A961] text-[#081433] px-7 py-3.5 text-[12px] font-bold tracking-[0.12em] uppercase hover:bg-[#F2D58B] transition-colors shrink-0"
          >
            Book Consultation
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </section>
    </div>
  );
}

const staff = [
  {
    name: "Matrika Prasad Niraula",
    title: "Managing Director",
    email: "lawyers.adr@gmail.com",
    image: "https://pub-6a8b798bea3849c8aa4beb569a2df606.r2.dev/images/team/matrika.png",
  },
  {
    name: "Rabina Jangam",
    title: "Executive Officer",
    email: "rabina.niac@gmail.com",
    image: "https://pub-6a8b798bea3849c8aa4beb569a2df606.r2.dev/images/team/rabina-e1722594475871-255x182.jpg",
  },
];

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";
      const response = await fetch(`${API_URL}/contact/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Failed to send message");
      setSuccess(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-5">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="First name *"
            className="w-full border border-gray-300 px-4 py-3 text-sm text-[#555] placeholder:text-[#999] focus:outline-none focus:border-primary transition-colors"
          />
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="E-mail *"
            className="w-full border border-gray-300 px-4 py-3 text-sm text-[#555] placeholder:text-[#999] focus:outline-none focus:border-primary transition-colors"
          />
          <input
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="Phone *"
            className="w-full border border-gray-300 px-4 py-3 text-sm text-[#555] placeholder:text-[#999] focus:outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="space-y-5">
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="Your Message *"
            rows="6"
            className="w-full border border-gray-300 px-4 py-3 text-sm text-[#555] placeholder:text-[#999] focus:outline-none focus:border-primary transition-colors resize-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 text-[13px] font-semibold tracking-[0.05em] uppercase hover:bg-primary/90 transition-all disabled:opacity-60"
          >
            {loading ? "SENDING..." : "submit"}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-4 bg-red-50 border border-red-300 text-red-700 px-4 py-3 text-sm">{error}</div>
      )}
      {success && (
        <div className="mt-4 bg-green-50 border border-green-300 text-green-700 px-4 py-3 text-sm">
          Thank you! Your message has been sent successfully.
        </div>
      )}
    </form>
  );
}
