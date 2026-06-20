"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Briefcase, Euro, Clock, GraduationCap, Globe } from "lucide-react";

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay }} className={className}>
      {children}
    </motion.div>
  );
}

const ausbildungPrograms = [
  { title: "Mechatronics", salary: "€800-1,100/mo", duration: "3.5 years", sector: "Manufacturing", demand: "Very High" },
  { title: "IT Specialist", salary: "€900-1,200/mo", duration: "3 years", sector: "Technology", demand: "Very High" },
  { title: "Healthcare Assistant", salary: "€700-1,000/mo", duration: "3 years", sector: "Healthcare", demand: "High" },
  { title: "Hotel Management", salary: "€600-900/mo", duration: "3 years", sector: "Hospitality", demand: "High" },
  { title: "Electrician", salary: "€800-1,100/mo", duration: "3.5 years", sector: "Trades", demand: "Very High" },
  { title: "Banking & Finance", salary: "€900-1,200/mo", duration: "3 years", sector: "Finance", demand: "Medium" },
];

export default function AusbildungPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 gradient-hero relative overflow-hidden isolate">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none"><div className="absolute top-20 right-20 w-72 h-72 bg-accent-400 rounded-full blur-[100px] opacity-10" /></div>
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
              <Link href="/" className="hover:text-white/70">Home</Link><span>/</span>
              <Link href="/germany-portal" className="hover:text-white/70">Germany Portal</Link><span>/</span>
              <span className="text-white/80">Ausbildung</span>
            </nav>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-500/20 text-accent-300 rounded-full text-sm font-medium border border-accent-500/30 mb-4">
              💼 Earn While You Learn
            </span>
            <h1 className="heading-xl text-white mb-4">Ausbildung Programs in Germany</h1>
            <p className="text-lg text-white/70 leading-relaxed">Vocational training programs that let you earn a salary while getting certified. No university degree required — perfect for hands-on learners.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      {/* What is Ausbildung */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2 className="heading-lg text-navy-800 mb-4">What is Ausbildung?</h2>
              <p className="text-muted leading-relaxed mb-6">
                Ausbildung is Germany&apos;s renowned dual vocational training system that combines practical on-the-job training with
                theoretical classroom education. You work at a company while attending a vocational school (Berufsschule), earning a
                monthly salary throughout the program.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Euro, label: "€600-1,200/mo salary" },
                  { icon: Clock, label: "2-3.5 years duration" },
                  { icon: Briefcase, label: "Guaranteed job placement" },
                  { icon: GraduationCap, label: "No degree required" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 p-3 bg-surface rounded-xl">
                    <div className="w-10 h-10 rounded-lg bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-navy-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-surface rounded-2xl p-8 border border-border">
                <h3 className="heading-md text-navy-800 mb-4">Requirements</h3>
                <ul className="space-y-3">
                  {[
                    "Minimum B1/B2 German language level",
                    "At least 10th grade education (or equivalent)",
                    "Age: typically 18-35 years",
                    "Clean criminal background check",
                    "Valid passport",
                    "Motivation letter in German",
                  ].map((req) => (
                    <li key={req} className="flex items-start gap-3 text-sm text-navy-600">
                      <CheckCircle className="w-5 h-5 text-accent-500 mt-0.5 shrink-0" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <FadeIn className="text-center mb-12">
            <h2 className="heading-lg text-navy-800">Popular Ausbildung Programs</h2>
            <p className="text-muted mt-3">High-demand vocational training programs for international applicants</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ausbildungPrograms.map((prog, i) => (
              <FadeIn key={prog.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl border border-border p-6 card-hover">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="heading-sm text-navy-800">{prog.title}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${prog.demand === "Very High" ? "bg-accent-50 text-accent-600" : "bg-amber-50 text-amber-600"}`}>
                      {prog.demand} demand
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    {[
                      { label: "Salary", value: prog.salary },
                      { label: "Duration", value: prog.duration },
                      { label: "Sector", value: prog.sector },
                    ].map((row) => (
                      <div key={row.label} className="flex justify-between text-sm">
                        <span className="text-muted">{row.label}</span>
                        <span className="font-medium text-navy-700">{row.value}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/contact" className="inline-flex items-center gap-1 text-sm font-medium text-navy-500 hover:text-accent-500 transition-colors">
                    Get Guidance <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <FadeIn className="text-center mb-12">
            <h2 className="heading-lg text-navy-800">Application Process</h2>
          </FadeIn>
          <div className="max-w-3xl mx-auto">
            {[
              { step: 1, title: "Learn German (B1/B2)", desc: "Enroll in a German language course and achieve at least B1 level." },
              { step: 2, title: "Find an Ausbildung Position", desc: "Search on ausbildung.de, IHK, or through our guided placement program." },
              { step: 3, title: "Apply & Interview", desc: "Submit your German CV and motivation letter. Prepare for video interviews." },
              { step: 4, title: "Receive Contract", desc: "Get your Ausbildung contract from the employer — this is your key document." },
              { step: 5, title: "Apply for Visa", desc: "Apply at the German embassy with your training contract and language certificate." },
              { step: 6, title: "Start Your Ausbildung!", desc: "Arrive in Germany, register, and begin your dual training journey." },
            ].map((s, i) => (
              <FadeIn key={s.step} delay={i * 0.1}>
                <div className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {s.step}
                    </div>
                    {i < 5 && <div className="w-0.5 h-full bg-navy-100 mt-2" />}
                  </div>
                  <div className="pb-8">
                    <h3 className="font-heading font-semibold text-navy-800 mb-1">{s.title}</h3>
                    <p className="text-sm text-muted">{s.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-primary">
        <div className="container-main text-center">
          <FadeIn>
            <h2 className="heading-lg text-white mb-4">Interested in Ausbildung?</h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">Get personalized help finding the right Ausbildung program and navigating the application process.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-accent-500 text-white rounded-full font-semibold shadow-lg hover:bg-accent-600 transition-all hover:scale-[1.02]">
              Get Guidance <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
