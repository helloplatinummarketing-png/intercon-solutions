"use client";

import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";

// ── Animation variants (transform + opacity only) ──────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
};

// ── Static data ────────────────────────────────────────────────────────────
const SERVICES = [
  {
    title: "CCTV & DVR",
    desc: "Crystal clear HD surveillance anytime, anywhere",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 10l4.553-2.069A1 1 0 0121 8.876V15.124a1 1 0 01-1.447.945L15 14" />
        <rect x="3" y="7" width="12" height="10" rx="2" />
        <circle cx="9" cy="12" r="1.5" />
      </svg>
    ),
  },
  {
    title: "Access Control",
    desc: "Biometric, RFID & keypad systems — secure, smart, reliable",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="11" width="14" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
        <circle cx="12" cy="16" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Intercoms",
    desc: "Video & audio intercoms — see, hear, speak, stay connected",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
        <rect x="8" y="6" width="8" height="6" rx="1" />
      </svg>
    ),
  },
  {
    title: "Electric Fence & Razor Wire",
    desc: "Maximum perimeter protection for any property",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    title: "Automatic Gates",
    desc: "Sliding & swing gates with remote access & control",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="9" height="16" rx="1" />
        <rect x="13" y="4" width="9" height="16" rx="1" />
        <path d="M11 12h2" />
        <path d="M5 8h3M5 12h3M5 16h3M16 8h3M16 12h3M16 16h3" />
      </svg>
    ),
  },
  {
    title: "Car Tracking",
    desc: "Real-time GPS tracking, geo-fencing & instant alerts",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v5" />
        <circle cx="16" cy="17" r="3" />
        <circle cx="7" cy="17" r="3" />
        <path d="M20.12 17.12L22 19" />
      </svg>
    ),
  },
  {
    title: "Metal Detectors",
    desc: "Handheld & walkthrough detectors for events & security",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </svg>
    ),
  },
  {
    title: "WiFi & Networking",
    desc: "WiFi extensions, Starlink & networking — eliminate dead zones",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0114.08 0" />
        <path d="M1.42 9a16 16 0 0121.16 0" />
        <path d="M8.53 16.11a6 6 0 016.95 0" />
        <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Solar Security Lights",
    desc: "Motion-activated solar lights with integrated cameras",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    ),
  },
  {
    title: "Smart Door Locks",
    desc: "Biometric, PIN & app-controlled locks with 9 advanced functions",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    title: "TV Mounting",
    desc: "Professional installation from KSH 1,500 — all TV sizes",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
];

const TRUST_PILLARS = [
  {
    title: "Quality Products",
    desc: "Trusted brands & long-lasting solutions",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L3 7v5c0 5.25 3.75 10.17 9 11.25 5.25-1.08 9-5.99 9-11.25V7L12 2z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Expert Installation",
    desc: "Skilled technicians — neat & professional",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: "After-Sales Support",
    desc: "We're here whenever you need us",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
      </svg>
    ),
  },
  {
    title: "Reliable & Trusted",
    desc: "Your security is our priority",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
];

// ── Logo ───────────────────────────────────────────────────────────────────
function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="11" fill="#1a3a7c" />
      <circle cx="22" cy="22" r="11" stroke="#06b6d4" strokeWidth="1.5" fill="none" />
      <ellipse cx="22" cy="22" rx="11" ry="6.5" stroke="#06b6d4" strokeWidth="1" fill="none" />
      <path d="M11 22 Q22 27 33 22" stroke="#93c5fd" strokeWidth="0.8" fill="none" />
      <path d="M11 22 Q22 17 33 22" stroke="#93c5fd" strokeWidth="0.8" fill="none" />
      {/* C orbit arc */}
      <path d="M39 14 A13 13 0 0 0 39 30" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="39" cy="14" r="2.5" fill="#06b6d4" />
      <circle cx="39" cy="30" r="2.5" fill="#06b6d4" />
      <circle cx="18" cy="18" r="2" fill="white" opacity="0.25" />
    </svg>
  );
}

// ── WhatsApp icon ──────────────────────────────────────────────────────────
function WhatsAppIcon() {
  return (
    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ── Phone icon ─────────────────────────────────────────────────────────────
function PhoneIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.1 2.19 2 2 0 012.07 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.06 7.91a16 16 0 006.06 6.06l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
    </svg>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────
export default function Home() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", time: "Anytime" });
  const [submitted, setSubmitted] = useState(false);

  const scrollToForm = () => {
    document.getElementById("callback")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen text-white bg-[#0a1628]">

      {/* ── NAVBAR ─────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0a1628]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LogoMark size={40} />
            <div className="leading-none">
              <p className="font-heading font-bold text-white text-lg tracking-widest uppercase">Intercon</p>
              <p className="text-cyan-400 text-[10px] tracking-[0.2em] uppercase">Solutions</p>
            </div>
          </div>

          <a href="tel:+254721740960" className="hidden md:flex items-center gap-2 text-sm text-white/70 hover:text-cyan-400 transition-colors">
            <PhoneIcon />
            +254 721 740 960
          </a>

          <button
            onClick={scrollToForm}
            className="bg-cyan-500 hover:bg-cyan-400 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:scale-105"
          >
            Request Callback
          </button>
        </div>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
        style={{
          background:
            "radial-gradient(ellipse at 70% 40%, rgba(6,182,212,0.13) 0%, transparent 55%), radial-gradient(ellipse at 15% 75%, rgba(30,64,175,0.22) 0%, transparent 50%), #0a1628",
        }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(6,182,212,0.5) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Corner glow */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-blue-700/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="flex flex-col items-center gap-6">

            {/* Badge */}
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold px-4 py-2 rounded-full tracking-widest uppercase"
            >
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
              Your Security, Our Priority
            </motion.span>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-8xl leading-tight"
            >
              Smart Security.
              <br />
              <span className="text-cyan-400">Reliable Solutions.</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              variants={fadeUp}
              className="font-heading font-semibold text-2xl sm:text-3xl text-white/60 italic"
            >
              We Supply, Advise &amp; Install!
            </motion.p>

            <motion.p variants={fadeUp} className="text-base sm:text-lg text-white/55 max-w-2xl leading-relaxed">
              Comprehensive security solutions for homes, offices, businesses &amp; institutions across Nairobi, Kenya.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mt-2">
              <button
                onClick={scrollToForm}
                className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold px-9 py-4 rounded-full text-base transition-all hover:scale-105 shadow-lg shadow-cyan-500/25"
              >
                Request a Callback
              </button>
              <a
                href="https://wa.me/254721740960"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 bg-green-500/15 hover:bg-green-500/25 border border-green-500/40 text-green-400 font-semibold px-9 py-4 rounded-full text-base transition-colors"
              >
                <WhatsAppIcon />
                WhatsApp Us
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap justify-center gap-10 mt-10 pt-10 border-t border-white/10 w-full"
            >
              {[
                { number: "500+", label: "Installations Done" },
                { number: "10+", label: "Years Experience" },
                { number: "24/7", label: "After-Sales Support" },
                { number: "100%", label: "Satisfaction Goal" },
              ].map(({ number, label }) => (
                <div key={label} className="text-center">
                  <p className="font-heading font-extrabold text-3xl sm:text-4xl text-cyan-400">{number}</p>
                  <p className="text-xs text-white/50 mt-1">{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a1628] to-transparent" />
      </section>

      {/* ── SERVICES ───────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0a1628]" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            className="text-center mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="text-cyan-400 text-xs font-semibold tracking-widest uppercase mb-3">
              What We Offer
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-heading font-extrabold text-3xl sm:text-5xl text-white">
              Our Security Services
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/50 mt-4 max-w-xl mx-auto text-sm">
              For Homes · Offices · Businesses · Institutions &amp; More
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            {SERVICES.map((service) => (
              <motion.div
                key={service.title}
                variants={fadeUp}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className="bg-[#0d1e3d] border border-white/10 hover:border-cyan-500/50 rounded-2xl p-6 transition-colors group cursor-default"
              >
                <div className="text-cyan-400 mb-4 transition-transform duration-200 group-hover:scale-110 origin-left">
                  {service.icon}
                </div>
                <h3 className="font-heading font-bold text-white text-sm mb-1.5">{service.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TRUST BAR ──────────────────────────────────────────────────── */}
      <section className="py-16 bg-[#060f1c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            {TRUST_PILLARS.map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={fadeUp}
                className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-white/[0.04] border border-white/10"
              >
                <div className="text-cyan-400">{pillar.icon}</div>
                <h3 className="font-heading font-bold text-white text-sm">{pillar.title}</h3>
                <p className="text-white/50 text-xs">{pillar.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SERVICE AREA BANNER ─────────────────────────────────────────── */}
      <section className="py-10 bg-cyan-500/10 border-y border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-wrap justify-center items-center gap-6 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {["CCTV", "ACCESS CONTROL", "INTERCOMS", "NETWORKING", "SMART SOLUTIONS & MORE"].map((tag) => (
              <motion.span
                key={tag}
                variants={fadeUp}
                className="text-cyan-400 font-heading font-semibold text-xs tracking-widest uppercase"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CALLBACK FORM ──────────────────────────────────────────────── */}
      <section id="callback" className="py-24 bg-[#0a1628]">
        <div className="max-w-lg mx-auto px-4 sm:px-6">

          <motion.div
            className="text-center mb-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="text-cyan-400 text-xs font-semibold tracking-widest uppercase mb-3">
              Get In Touch
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
              Request a Callback
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/50 mt-3 text-sm">
              Fill in the form below and we&apos;ll call you back within 2 hours
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
          >
            {submitted ? (
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-10 text-center">
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-5"
                >
                  <svg className="w-8 h-8 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </motion.div>
                <h3 className="font-heading font-bold text-xl text-white mb-2">Request Received!</h3>
                <p className="text-white/55 text-sm mb-6">Thank you! We&apos;ll call you back within 2 hours.</p>
                <a
                  href="https://wa.me/254721740960"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white text-sm font-semibold px-7 py-3 rounded-full transition-colors"
                >
                  <WhatsAppIcon />
                  Chat on WhatsApp
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#0d1e3d] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
              >
                {/* Name */}
                <div>
                  <label className="block text-sm text-white/60 mb-1.5 font-medium">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Kamau"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder:text-white/25 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm text-white/60 mb-1.5 font-medium">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+254 7XX XXX XXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder:text-white/25 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                  />
                </div>

                {/* Service */}
                <div>
                  <label className="block text-sm text-white/60 mb-1.5 font-medium">Service Required</label>
                  <select
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-[#0d1e3d] border border-white/15 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                    style={{ color: form.service ? "white" : "rgba(255,255,255,0.25)" }}
                  >
                    <option value="" disabled style={{ color: "#666", backgroundColor: "#0d1e3d" }}>
                      Select a service...
                    </option>
                    {SERVICES.map((s) => (
                      <option key={s.title} value={s.title} style={{ color: "white", backgroundColor: "#0d1e3d" }}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Time */}
                <div>
                  <label className="block text-sm text-white/60 mb-2.5 font-medium">Preferred Callback Time</label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Morning", "Afternoon", "Anytime"].map((t) => (
                      <label
                        key={t}
                        className={`flex items-center justify-center cursor-pointer rounded-xl border py-3.5 text-sm font-medium transition-all select-none ${
                          form.time === t
                            ? "border-cyan-500 bg-cyan-500/15 text-cyan-400"
                            : "border-white/15 text-white/50 hover:border-white/30 hover:text-white/70"
                        }`}
                      >
                        <input
                          type="radio"
                          name="time"
                          value={t}
                          className="sr-only"
                          onChange={() => setForm({ ...form, time: t })}
                        />
                        {t}
                      </label>
                    ))}
                  </div>
                  <p className="text-white/30 text-xs mt-1.5">
                    Morning: 8am–12pm &nbsp;·&nbsp; Afternoon: 12pm–5pm
                  </p>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-cyan-500 hover:bg-cyan-400 text-white font-heading font-bold py-4 rounded-xl text-base transition-all hover:scale-[1.02] mt-1 shadow-lg shadow-cyan-500/20"
                >
                  Request Callback
                </button>

                <p className="text-center text-white/35 text-xs">
                  Or WhatsApp us directly:{" "}
                  <a href="https://wa.me/254721740960" className="text-green-400 hover:underline" target="_blank" rel="noopener noreferrer">
                    +254 721 740 960
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer className="bg-[#060f1c] border-t border-white/10 pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">

            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <LogoMark size={42} />
                <div className="leading-none">
                  <p className="font-heading font-bold text-white text-lg tracking-widest uppercase">Intercon</p>
                  <p className="text-cyan-400 text-[10px] tracking-[0.2em] uppercase">Solutions</p>
                </div>
              </div>
              <p className="text-sm text-white/50 leading-relaxed max-w-xs mb-4">
                Nairobi&apos;s trusted security installation company. We supply, advise &amp; install comprehensive security systems for homes, offices &amp; businesses.
              </p>
              <p className="text-xs text-cyan-400/70 font-semibold tracking-wider">
                Smart Security. Reliable Solutions.
              </p>
            </div>

            {/* Services list */}
            <div>
              <h4 className="font-heading font-bold text-white text-sm tracking-widest uppercase mb-5">
                Our Services
              </h4>
              <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                {SERVICES.map((s) => (
                  <li key={s.title} className="flex items-center gap-1.5 text-white/50 text-xs">
                    <span className="w-1 h-1 bg-cyan-500 rounded-full flex-shrink-0" />
                    {s.title}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-heading font-bold text-white text-sm tracking-widest uppercase mb-5">
                Contact Us
              </h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <a href="tel:+254721740960" className="flex items-center gap-3 text-white/60 hover:text-cyan-400 transition-colors text-sm">
                    <PhoneIcon className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    +254 721 740 960
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/254721740960" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 hover:text-green-400 transition-colors text-sm">
                    <span className="text-green-400 flex-shrink-0">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </span>
                    +254 721 740 960 (WhatsApp)
                  </a>
                </li>
                <li>
                  <a href="mailto:interconsolutions.ke@gmail.com" className="flex items-center gap-3 text-white/60 hover:text-cyan-400 transition-colors text-sm">
                    <svg className="w-4 h-4 text-cyan-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    interconsolutions.ke@gmail.com
                  </a>
                </li>
                <li>
                  <a href="https://www.interconsolutions.co.ke" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 hover:text-cyan-400 transition-colors text-sm">
                    <svg className="w-4 h-4 text-cyan-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                    </svg>
                    www.interconsolutions.co.ke
                  </a>
                </li>
                <li className="flex items-center gap-3 text-white/60 text-sm">
                  <svg className="w-4 h-4 text-cyan-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Nairobi, Kenya
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/30 text-xs">
              © {new Date().getFullYear()} Intercon Solutions. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              {["CCTV", "ACCESS CONTROL", "INTERCOMS", "SMART SOLUTIONS"].map((tag) => (
                <span key={tag} className="text-white/25 text-[10px] tracking-wider uppercase hidden sm:inline">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ── FLOATING WHATSAPP ───────────────────────────────────────────── */}
      <motion.a
        href="https://wa.me/254721740960"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-400 text-white rounded-full flex items-center justify-center shadow-xl shadow-green-500/30 transition-colors"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 100, damping: 15 }}
        whileHover={{ scale: 1.12, transition: { duration: 0.2 } }}
      >
        <WhatsAppIcon />
      </motion.a>
    </div>
  );
}
