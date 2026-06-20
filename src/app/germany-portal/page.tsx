"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  GraduationCap, BookOpen, Plane, MapPin, ArrowRight,
  Globe, Users, Building2, CheckCircle, ChevronRight,
  Shield, Wallet, FileText, Award,
} from "lucide-react";
import { COUNTRY_INFO, MIGRATION_STEPS } from "@/lib/constants";

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function GermanyPortalPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-hero overflow-hidden isolate">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-80 h-80 bg-accent-400 rounded-full blur-[120px] opacity-10" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-navy-300 rounded-full blur-[150px] opacity-10" />
        </div>
        <div className="container-main relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 text-accent-300 rounded-full text-sm font-medium border border-white/20 mb-6">
              🇩🇪 Germany • 🇦🇹 Austria • 🇱🇺 Luxembourg
            </span>
            <h1 className="heading-xl text-white mb-4">
              Study Abroad in <span className="text-accent-400">Europe</span>
            </h1>
            <p className="text-lg text-white/70 mb-8 max-w-2xl leading-relaxed">
              Discover tuition-free universities, scholarships, Ausbildung programs, and complete
              migration guides for Germany, Austria, and Luxembourg.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/germany-portal/universities" className="inline-flex items-center gap-2 px-6 py-3 bg-accent-500 text-white rounded-full font-semibold hover:bg-accent-600 transition-all shadow-lg shadow-accent-500/30">
                Browse Universities <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/germany-portal/scholarships" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-all">
                Find Scholarships
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white border-b border-border">
        <div className="container-main">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Building2, value: "400+", label: "Public Universities" },
              { icon: GraduationCap, value: "€0", label: "Tuition Fees" },
              { icon: Users, value: "500+", label: "Students Placed" },
              { icon: Globe, value: "3", label: "Countries Covered" },
            ].map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <p className="text-2xl font-bold text-navy-800 font-heading">{stat.value}</p>
                  <p className="text-sm text-muted">{stat.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Sections */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <FadeIn className="text-center mb-12">
            <h2 className="heading-lg text-navy-800">Explore Your Options</h2>
            <p className="text-muted mt-3 max-w-xl mx-auto">Everything you need to plan your European education journey</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Building2, title: "University Listings", desc: "Browse 400+ public universities with filters for course, city, and tuition.", href: "/germany-portal/universities", color: "bg-navy-50 text-navy-600" },
              { icon: Award, title: "Scholarships", desc: "Find scholarships with eligibility criteria and application deadlines.", href: "/germany-portal/scholarships", color: "bg-accent-50 text-accent-600" },
              { icon: BookOpen, title: "Ausbildung Programs", desc: "Earn while you learn — vocational training with salary in Germany.", href: "/germany-portal/ausbildung", color: "bg-amber-50 text-amber-600" },
              { icon: MapPin, title: "Migration Guide", desc: "Step-by-step visa, documents, blocked account, and arrival guide.", href: "/germany-portal/migration-guide", color: "bg-navy-50 text-navy-600" },
              { icon: Globe, title: "Country Guides", desc: "In-depth guides for living and studying in Germany, Austria & Luxembourg.", href: "/germany-portal/countries/germany", color: "bg-accent-50 text-accent-600" },
              { icon: Plane, title: "Free Master's", desc: "Discover how to get a tuition-free Master's degree in Germany.", href: "/germany-portal/universities", color: "bg-amber-50 text-amber-600" },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <Link href={item.href} className="group block p-6 rounded-2xl border border-border hover:border-transparent hover:shadow-xl hover:shadow-navy-900/8 transition-all duration-300 hover:-translate-y-1 bg-white h-full">
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="heading-sm text-navy-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed mb-3">{item.desc}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-navy-500 group-hover:text-accent-500 transition-colors">
                    Explore <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Country Comparison */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <FadeIn className="text-center mb-12">
            <h2 className="heading-lg text-navy-800">Compare Countries</h2>
            <p className="text-muted mt-3">Side-by-side comparison of study destinations</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(Object.entries(COUNTRY_INFO) as [string, typeof COUNTRY_INFO.Germany][]).map(([country, info], i) => (
              <FadeIn key={country} delay={i * 0.15}>
                <div className="bg-white rounded-2xl p-6 border border-border card-hover">
                  <div className="text-center mb-6">
                    <span className="text-4xl mb-2 block">{info.flag}</span>
                    <h3 className="heading-md text-navy-800">{country}</h3>
                    <p className="text-sm text-muted">{info.capital}</p>
                  </div>
                  <ul className="space-y-3">
                    {[
                      { label: "Language", value: info.language },
                      { label: "Universities", value: `${info.universities}+` },
                      { label: "Tuition Free", value: info.tuitionFree ? "Yes ✅" : "Low cost" },
                      { label: "Living Cost", value: info.livingCost },
                      { label: "Work Hours", value: info.workHours },
                    ].map((row) => (
                      <li key={row.label} className="flex justify-between items-center text-sm border-b border-border-light pb-2 last:border-0">
                        <span className="text-muted">{row.label}</span>
                        <span className="font-medium text-navy-700">{row.value}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/germany-portal/countries/${country.toLowerCase()}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-navy-500 hover:text-accent-500 transition-colors"
                  >
                    Full Guide <ArrowRight className="w-4 h-4" />
                  </Link>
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
            <h2 className="heading-lg text-white mb-4">Ready to Start Your European Journey?</h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">Get personalized guidance from our experts. Book a free consultation today.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-accent-500 text-white rounded-full font-semibold shadow-lg hover:bg-accent-600 transition-all hover:scale-[1.02]">
              Book Free Consultation <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
