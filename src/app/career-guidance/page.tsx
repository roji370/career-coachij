"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, BookOpen, GraduationCap, Stethoscope, Monitor, Building2, ArrowRight, ChevronRight, Sparkles } from "lucide-react";

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay }} className={className}>
      {children}
    </motion.div>
  );
}

const services = [
  {
    icon: Compass, title: "Stream Selector", desc: "Not sure what to study after 10th or 12th? Our AI-powered tool recommends the best stream based on your marks and interests.",
    href: "/career-guidance/stream-selector", color: "bg-navy-50 text-navy-600", tag: "Most Popular",
  },
  {
    icon: BookOpen, title: "Career Mapper", desc: "Discover career paths aligned with your interests. Explore salary ranges, growth potential, and required skills.",
    href: "/career-guidance/career-mapper", color: "bg-accent-50 text-accent-600", tag: null,
  },
  {
    icon: Stethoscope, title: "MBBS Abroad", desc: "Explore affordable MBBS programs in Russia, Philippines, Georgia, and more. Compare costs and recognition.",
    href: "/career-guidance/mbbs-abroad", color: "bg-red-50 text-red-600", tag: null,
  },
  {
    icon: Monitor, title: "Online Degrees", desc: "Curated list of recognized online degree programs from top universities worldwide.",
    href: "/career-guidance/online-degrees", color: "bg-purple-50 text-purple-600", tag: null,
  },
  {
    icon: Building2, title: "India Colleges Explorer", desc: "Explore colleges across India with NIRF rankings, admission criteria, and placement data.",
    href: "/career-guidance/india-colleges", color: "bg-amber-50 text-amber-600", tag: null,
  },
  {
    icon: GraduationCap, title: "Job Transition Coaching", desc: "Looking to switch careers? Get personalized guidance for a smooth career transition.",
    href: "/contact", color: "bg-navy-50 text-navy-600", tag: null,
  },
];

export default function CareerGuidancePage() {
  return (
    <>
      <section className="pt-32 pb-20 gradient-hero relative overflow-hidden isolate">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none"><div className="absolute top-20 right-20 w-72 h-72 bg-accent-400 rounded-full blur-[100px] opacity-10" /></div>
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-500/20 text-accent-300 rounded-full text-sm font-medium border border-accent-500/30 mb-6">
              <Sparkles className="w-4 h-4" /> AI-Powered Guidance
            </span>
            <h1 className="heading-xl text-white mb-4">Career Guidance <span className="text-accent-400">Platform</span></h1>
            <p className="text-lg text-white/70 leading-relaxed">Discover your ideal career path with our intelligent tools. From stream selection to career mapping — make informed decisions about your future.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.1}>
                <Link href={s.href} className="group block p-6 rounded-2xl border border-border hover:border-transparent hover:shadow-xl hover:shadow-navy-900/8 transition-all duration-300 hover:-translate-y-1 bg-white h-full relative overflow-hidden">
                  {s.tag && (
                    <span className="absolute top-4 right-4 px-2.5 py-0.5 bg-accent-500 text-white rounded-full text-xs font-semibold">{s.tag}</span>
                  )}
                  <div className={`w-12 h-12 rounded-xl ${s.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <s.icon className="w-6 h-6" />
                  </div>
                  <h3 className="heading-sm text-navy-800 mb-2">{s.title}</h3>
                  <p className="text-sm text-muted leading-relaxed mb-4">{s.desc}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-navy-500 group-hover:text-accent-500 transition-colors">
                    Explore <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 gradient-primary">
        <div className="container-main text-center">
          <FadeIn>
            <h2 className="heading-lg text-white mb-4">Confused About Your Career?</h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">Get 1-on-1 career counseling from our experts. We&apos;ll help you find the perfect path.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-accent-500 text-white rounded-full font-semibold shadow-lg hover:bg-accent-600 transition-all hover:scale-[1.02]">
              Book Career Counseling <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
