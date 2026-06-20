"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Stethoscope, ArrowRight, CheckCircle, Globe, DollarSign, Clock, GraduationCap } from "lucide-react";

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay }} className={className}>{children}</motion.div>;
}

const countries = [
  { country: "Russia", flag: "🇷🇺", cost: "₹20-30 Lakh total", duration: "6 years", language: "English + Russian", recognition: "NMC Recognized", pros: ["Low cost", "NMC recognized", "No donation"] },
  { country: "Philippines", flag: "🇵🇭", cost: "₹15-25 Lakh total", duration: "5.5 years", language: "English", recognition: "WHO/NMC Listed", pros: ["English medium", "US-based curriculum", "Low cost"] },
  { country: "Georgia", flag: "🇬🇪", cost: "₹25-35 Lakh total", duration: "6 years", language: "English", recognition: "WHO/NMC Listed", pros: ["European education", "Safe country", "Easy visa"] },
  { country: "Kazakhstan", flag: "🇰🇿", cost: "₹18-28 Lakh total", duration: "5 years", language: "English", recognition: "WHO/NMC Listed", pros: ["Affordable", "Indian food available", "Direct flights"] },
  { country: "Germany", flag: "🇩🇪", cost: "₹0-5 Lakh/year", duration: "6 years", language: "German (C1)", recognition: "WHO/EU Recognized", pros: ["Tuition free", "World-class", "EU practice rights"] },
  { country: "Ukraine", flag: "🇺🇦", cost: "₹20-30 Lakh total", duration: "6 years", language: "English", recognition: "WHO/NMC Listed", pros: ["Low cost", "English medium", "Indian community"] },
];

export default function MBBSAbroadPage() {
  return (
    <>
      <section className="pt-32 pb-20 gradient-hero relative overflow-hidden isolate">
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
              <Link href="/" className="hover:text-white/70">Home</Link><span>/</span>
              <Link href="/career-guidance" className="hover:text-white/70">Career Guidance</Link><span>/</span>
              <span className="text-white/80">MBBS Abroad</span>
            </nav>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-500/20 text-red-300 rounded-full text-sm font-medium border border-red-500/30 mb-4">
              <Stethoscope className="w-4 h-4" /> Medical Education
            </span>
            <h1 className="heading-xl text-white mb-4">Study MBBS Abroad</h1>
            <p className="text-lg text-white/70">Affordable, recognized MBBS programs worldwide. Compare costs, duration, and recognition status.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      <section className="section-padding bg-white">
        <div className="container-main">
          <FadeIn className="text-center mb-12">
            <h2 className="heading-lg text-navy-800">Compare MBBS Destinations</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {countries.map((c, i) => (
              <FadeIn key={c.country} delay={i * 0.1}>
                <div className="bg-white rounded-2xl border border-border p-6 card-hover h-full">
                  <div className="text-center mb-4">
                    <span className="text-4xl block mb-2">{c.flag}</span>
                    <h3 className="heading-md text-navy-800">{c.country}</h3>
                    <span className="text-xs text-accent-600 font-medium">{c.recognition}</span>
                  </div>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm"><span className="text-muted flex items-center gap-1"><DollarSign className="w-3 h-3" />Cost</span><span className="font-medium text-navy-700">{c.cost}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-muted flex items-center gap-1"><Clock className="w-3 h-3" />Duration</span><span className="font-medium text-navy-700">{c.duration}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-muted flex items-center gap-1"><Globe className="w-3 h-3" />Language</span><span className="font-medium text-navy-700">{c.language}</span></div>
                  </div>
                  <div className="border-t border-border pt-3">
                    <p className="text-xs text-muted mb-2 font-medium">Advantages:</p>
                    {c.pros.map((p) => (
                      <span key={p} className="inline-block px-2 py-1 bg-accent-50 text-accent-600 rounded text-xs mr-1 mb-1">{p}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 gradient-primary">
        <div className="container-main text-center">
          <FadeIn>
            <h2 className="heading-lg text-white mb-4">Need MBBS Admission Guidance?</h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">Get expert advice on choosing the right country and university for your MBBS journey.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-accent-500 text-white rounded-full font-semibold shadow-lg hover:bg-accent-600 transition-all hover:scale-[1.02]">
              Book MBBS Consultation <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
