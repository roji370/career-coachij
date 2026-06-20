"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Monitor, ArrowRight, Globe, Clock, Award, CheckCircle } from "lucide-react";

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay }} className={className}>{children}</motion.div>;
}

const degrees = [
  { title: "MBA Online", university: "IIM (Various)", duration: "2 years", cost: "₹3-15 Lakh", field: "Business", recognition: "UGC/AICTE", features: ["NIRF ranked", "Weekend classes", "Industry projects"] },
  { title: "M.Sc. Data Science", university: "BITS Pilani / IIT Madras", duration: "1.5-2 years", cost: "₹2-4 Lakh", field: "Technology", recognition: "UGC", features: ["Self-paced", "Industry relevant", "Affordable"] },
  { title: "BBA Online", university: "Amity / NMIMS / Manipal", duration: "3 years", cost: "₹1-3 Lakh", field: "Business", recognition: "UGC-DEB", features: ["Work alongside", "Recognized degree", "Flexible"] },
  { title: "M.A. Psychology", university: "IGNOU / Amity", duration: "2 years", cost: "₹30K-2 Lakh", field: "Social Science", recognition: "UGC", features: ["Affordable", "Well-recognized", "Self-paced"] },
  { title: "MCA Online", university: "IGNOU / Manipal", duration: "2-3 years", cost: "₹50K-2 Lakh", field: "Technology", recognition: "UGC-DEB", features: ["Career switch friendly", "Affordable", "Flexible"] },
  { title: "PG Diploma in ML/AI", university: "IIIT Bangalore (upGrad)", duration: "1 year", cost: "₹3-5 Lakh", field: "Technology", recognition: "IIIT-B Certificate", features: ["Industry mentors", "Capstone project", "Job assistance"] },
];

export default function OnlineDegreesPage() {
  return (
    <>
      <section className="pt-32 pb-12 gradient-hero relative overflow-hidden isolate">
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
              <Link href="/" className="hover:text-white/70">Home</Link><span>/</span>
              <Link href="/career-guidance" className="hover:text-white/70">Career Guidance</Link><span>/</span>
              <span className="text-white/80">Online Degrees</span>
            </nav>
            <h1 className="heading-xl text-white mb-4">Online Degrees</h1>
            <p className="text-lg text-white/70">Earn recognized degrees from top universities — study at your own pace, from anywhere.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-surface to-transparent" />
      </section>

      <section className="section-padding bg-surface">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {degrees.map((d, i) => (
              <FadeIn key={d.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl border border-border p-6 card-hover h-full flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-xs font-medium">{d.field}</span>
                    <span className="text-xs text-muted">{d.recognition}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-navy-800 text-lg mb-1">{d.title}</h3>
                  <p className="text-sm text-muted mb-4">{d.university}</p>
                  <div className="space-y-2 mb-4 flex-1">
                    <div className="flex justify-between text-sm"><span className="text-muted flex items-center gap-1"><Clock className="w-3 h-3" />Duration</span><span className="font-medium text-navy-700">{d.duration}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-muted flex items-center gap-1"><Monitor className="w-3 h-3" />Cost</span><span className="font-medium text-accent-600">{d.cost}</span></div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {d.features.map((f) => (
                      <span key={f} className="px-2 py-1 bg-surface rounded text-xs text-navy-600">{f}</span>
                    ))}
                  </div>
                  <Link href="/contact" className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-navy-500 hover:text-accent-500 transition-colors">
                    Get Guidance <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
