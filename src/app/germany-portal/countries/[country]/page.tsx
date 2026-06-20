"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Globe, Building2, GraduationCap, Briefcase, MapPin, CheckCircle } from "lucide-react";
import { COUNTRY_INFO } from "@/lib/constants";
import { use } from "react";

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay }} className={className}>
      {children}
    </motion.div>
  );
}

const countryDetails: Record<string, { highlights: string[]; popularCities: string[]; topUniversities: string[]; jobMarket: string }> = {
  germany: {
    highlights: [
      "Tuition-free education at public universities",
      "Strong economy with low unemployment",
      "Post-study work visa (18 months)",
      "Rich cultural heritage and vibrant student life",
      "Excellent public transportation",
      "High quality of life",
    ],
    popularCities: ["Munich", "Berlin", "Hamburg", "Frankfurt", "Stuttgart", "Cologne"],
    topUniversities: ["TU Munich", "LMU Munich", "RWTH Aachen", "Heidelberg University", "Humboldt University Berlin"],
    jobMarket: "Germany has Europe's largest economy with strong demand in engineering, IT, healthcare, and manufacturing. International graduates can stay up to 18 months to find work.",
  },
  austria: {
    highlights: [
      "Low tuition fees (€726/semester for non-EU)",
      "Vienna ranked #1 most liveable city",
      "High quality education system",
      "Central European location",
      "Beautiful landscapes and culture",
      "Strong research opportunities",
    ],
    popularCities: ["Vienna", "Graz", "Salzburg", "Innsbruck", "Linz"],
    topUniversities: ["University of Vienna", "TU Wien", "University of Graz", "University of Innsbruck", "WU Vienna"],
    jobMarket: "Austria offers excellent job prospects in tourism, technology, banking, and international organizations. Post-study work opportunities available.",
  },
  luxembourg: {
    highlights: [
      "Multilingual environment (French, German, Luxembourgish)",
      "Highest minimum wage in the EU",
      "International and multicultural",
      "Strategic location in Europe",
      "Strong financial sector",
      "Small but well-funded university system",
    ],
    popularCities: ["Luxembourg City", "Esch-sur-Alzette", "Belval"],
    topUniversities: ["University of Luxembourg"],
    jobMarket: "Luxembourg has a thriving financial sector, EU institutions, and technology companies. Despite its small size, it offers excellent career prospects and high salaries.",
  },
};

export default function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = use(params);
  const countryKey = country.toLowerCase();
  const countryName = country.charAt(0).toUpperCase() + country.slice(1);
  const info = COUNTRY_INFO[countryName as keyof typeof COUNTRY_INFO];
  const details = countryDetails[countryKey];

  if (!info || !details) {
    return (
      <div className="pt-32 pb-20 text-center">
        <div className="container-main">
          <h1 className="heading-lg text-navy-800 mb-4">Country Not Found</h1>
          <Link href="/germany-portal" className="text-accent-500 hover:underline">Back to Germany Portal</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="pt-32 pb-20 gradient-hero relative overflow-hidden isolate">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none"><div className="absolute top-20 right-20 w-72 h-72 bg-accent-400 rounded-full blur-[100px] opacity-10" /></div>
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
              <Link href="/" className="hover:text-white/70">Home</Link><span>/</span>
              <Link href="/germany-portal" className="hover:text-white/70">Germany Portal</Link><span>/</span>
              <span className="text-white/80">{countryName}</span>
            </nav>
            <span className="text-6xl mb-4 block">{info.flag}</span>
            <h1 className="heading-xl text-white mb-4">Study in {countryName}</h1>
            <p className="text-lg text-white/70 leading-relaxed">Complete guide to studying, working, and living in {countryName}.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      {/* Quick Facts */}
      <section className="py-12 bg-white border-b border-border">
        <div className="container-main">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { label: "Capital", value: info.capital },
              { label: "Language", value: info.language },
              { label: "Universities", value: `${info.universities}+` },
              { label: "Living Cost", value: info.livingCost },
              { label: "Work Hours", value: info.workHours },
            ].map((fact) => (
              <div key={fact.label} className="text-center p-4 bg-surface rounded-xl">
                <p className="text-xs text-muted mb-1">{fact.label}</p>
                <p className="text-sm font-semibold text-navy-800">{fact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12">
            <FadeIn>
              <h2 className="heading-lg text-navy-800 mb-6">Why {countryName}?</h2>
              <ul className="space-y-3">
                {details.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-navy-600">
                    <CheckCircle className="w-5 h-5 text-accent-500 mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
            <div className="space-y-6">
              <FadeIn delay={0.1}>
                <div className="bg-surface rounded-2xl p-6 border border-border">
                  <h3 className="heading-sm text-navy-800 mb-3 flex items-center gap-2"><MapPin className="w-5 h-5 text-accent-500" /> Popular Cities</h3>
                  <div className="flex flex-wrap gap-2">
                    {details.popularCities.map((c) => (
                      <span key={c} className="px-3 py-1.5 bg-white border border-border rounded-full text-sm text-navy-600">{c}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="bg-surface rounded-2xl p-6 border border-border">
                  <h3 className="heading-sm text-navy-800 mb-3 flex items-center gap-2"><GraduationCap className="w-5 h-5 text-accent-500" /> Top Universities</h3>
                  <ul className="space-y-2">
                    {details.topUniversities.map((u) => (
                      <li key={u} className="text-sm text-navy-600 flex items-center gap-2"><Building2 className="w-4 h-4 text-muted" /> {u}</li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Job Market */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <FadeIn>
            <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8 border border-border">
              <h2 className="heading-lg text-navy-800 mb-4 flex items-center gap-3">
                <Briefcase className="w-8 h-8 text-accent-500" /> Job Market
              </h2>
              <p className="text-muted leading-relaxed">{details.jobMarket}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 gradient-primary">
        <div className="container-main text-center">
          <FadeIn>
            <h2 className="heading-lg text-white mb-4">Ready to Study in {countryName}?</h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">Get expert guidance tailored to {countryName}.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/germany-portal/universities" className="inline-flex items-center gap-2 px-8 py-4 bg-accent-500 text-white rounded-full font-semibold shadow-lg hover:bg-accent-600 transition-all hover:scale-[1.02]">
                Browse Universities <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-all">
                Book Consultation
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
