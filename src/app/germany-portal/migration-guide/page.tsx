"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, FileText, Send, Mail, Wallet, Shield, Plane, ArrowRight, CheckCircle, MapPin } from "lucide-react";
import { MIGRATION_STEPS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = { Search, FileText, Send, Mail, Wallet, Shield, Plane, MapPin };

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay }} className={className}>
      {children}
    </motion.div>
  );
}

export default function MigrationGuidePage() {
  return (
    <>
      <section className="pt-32 pb-20 gradient-hero relative overflow-hidden isolate">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none"><div className="absolute top-20 right-20 w-72 h-72 bg-accent-400 rounded-full blur-[100px] opacity-10" /></div>
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
              <Link href="/" className="hover:text-white/70">Home</Link><span>/</span>
              <Link href="/germany-portal" className="hover:text-white/70">Germany Portal</Link><span>/</span>
              <span className="text-white/80">Migration Guide</span>
            </nav>
            <h1 className="heading-xl text-white mb-4">Step-by-Step Migration Guide</h1>
            <p className="text-lg text-white/70 leading-relaxed">Everything you need to know — from choosing a program to landing in Germany. Follow our proven 8-step process.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="max-w-4xl mx-auto">
            {MIGRATION_STEPS.map((step, i) => {
              const Icon = iconMap[step.icon] || MapPin;
              return (
                <FadeIn key={step.step} delay={i * 0.08}>
                  <div className="flex gap-6 mb-0">
                    <div className="flex flex-col items-center">
                      <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-white shrink-0 shadow-md">
                        <Icon className="w-6 h-6" />
                      </div>
                      {i < MIGRATION_STEPS.length - 1 && (
                        <div className="w-0.5 flex-1 bg-gradient-to-b from-navy-300 to-navy-100 mt-3" />
                      )}
                    </div>
                    <div className="pb-12">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-2.5 py-0.5 bg-navy-50 text-navy-600 rounded-full text-xs font-bold">Step {step.step}</span>
                        <span className="text-xs text-muted">{step.duration}</span>
                      </div>
                      <h3 className="heading-md text-navy-800 mb-2">{step.title}</h3>
                      <p className="text-muted leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Document Checklist */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <FadeIn className="text-center mb-12">
            <h2 className="heading-lg text-navy-800">Document Checklist</h2>
            <p className="text-muted mt-3">Make sure you have all these documents ready</p>
          </FadeIn>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl border border-border p-8">
              {[
                "Valid passport (minimum 6 months validity)",
                "University admission letter (Zulassungsbescheid)",
                "Proof of German blocked account (€11,904)",
                "Health insurance certificate",
                "Academic transcripts & certificates (apostilled)",
                "German language certificate (if required)",
                "Motivation letter / CV",
                "Passport-size photographs (biometric)",
                "Proof of accommodation in Germany",
                "Completed visa application form",
              ].map((doc, i) => (
                <FadeIn key={doc} delay={i * 0.05}>
                  <label className="flex items-center gap-3 py-3 border-b border-border-light last:border-0 cursor-pointer group">
                    <div className="w-6 h-6 rounded-md border-2 border-navy-200 group-hover:border-accent-400 flex items-center justify-center transition-colors">
                      <CheckCircle className="w-4 h-4 text-transparent group-hover:text-accent-400 transition-colors" />
                    </div>
                    <span className="text-sm text-navy-700">{doc}</span>
                  </label>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 gradient-primary">
        <div className="container-main text-center">
          <FadeIn>
            <h2 className="heading-lg text-white mb-4">Need Help With Your Application?</h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">Our experts will guide you through the entire process step by step.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-accent-500 text-white rounded-full font-semibold shadow-lg hover:bg-accent-600 transition-all hover:scale-[1.02]">
              Book Consultation <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
