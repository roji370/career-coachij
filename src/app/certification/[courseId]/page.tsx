"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle, Clock, Users, Star, Shield, Award, BookOpen, ChevronDown } from "lucide-react";
import { SAMPLE_COURSES } from "@/lib/constants";
import { useState } from "react";

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay }} className={className}>{children}</motion.div>;
}

export default function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const course = SAMPLE_COURSES.find((c) => c.id === courseId);
  const [expandedModule, setExpandedModule] = useState<number | null>(0);

  if (!course) {
    return (
      <div className="pt-32 pb-20 text-center">
        <div className="container-main">
          <h1 className="heading-lg text-navy-800 mb-4">Course Not Found</h1>
          <Link href="/certification" className="text-accent-500 hover:underline">Back to Courses</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 gradient-hero relative overflow-hidden isolate">
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
              <Link href="/" className="hover:text-white/70">Home</Link><span>/</span>
              <Link href="/certification" className="hover:text-white/70">Certification</Link><span>/</span>
              <span className="text-white/80">{course.title}</span>
            </nav>
            <span className="px-3 py-1 bg-white/10 text-white/80 rounded-full text-xs font-medium border border-white/20">{course.level}</span>
            <h1 className="heading-xl text-white mt-4 mb-4">{course.title}</h1>
            <p className="text-lg text-white/70 leading-relaxed mb-6">{course.description}</p>
            <div className="flex flex-wrap items-center gap-6 text-white/60 text-sm mb-8">
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {course.duration}</span>
              <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {course.enrollmentCount} enrolled</span>
              <span className="flex items-center gap-1"><Star className="w-4 h-4 text-amber-400" /> {course.rating}/5 rating</span>
            </div>
            <div className="flex items-center gap-4">
              <div>
                <span className="text-sm line-through text-white/40">₹{course.originalPrice?.toLocaleString()}</span>
                <span className="text-3xl font-bold text-white font-heading ml-2">₹{course.price.toLocaleString()}</span>
              </div>
              <Link href="/contact"
                className="px-8 py-3.5 bg-accent-500 text-white rounded-full font-semibold shadow-lg shadow-accent-500/30 hover:bg-accent-600 transition-all hover:scale-[1.02] flex items-center gap-2">
                Enroll Now <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      {/* Features */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="heading-lg text-navy-800 mb-6">What You&apos;ll Learn</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                  {course.features.map((f) => (
                    <div key={f} className="flex items-center gap-3 p-3 bg-surface rounded-xl">
                      <CheckCircle className="w-5 h-5 text-accent-500 shrink-0" />
                      <span className="text-sm text-navy-700">{f}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>

              {/* Curriculum */}
              <FadeIn delay={0.1}>
                <h2 className="heading-lg text-navy-800 mb-6">Curriculum</h2>
                <div className="space-y-3">
                  {course.curriculum.map((mod, i) => (
                    <div key={mod.title} className="bg-surface rounded-xl border border-border overflow-hidden">
                      <button onClick={() => setExpandedModule(expandedModule === i ? null : i)}
                        className="w-full px-5 py-4 flex items-center justify-between text-left">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-lg bg-navy-600 text-white flex items-center justify-center text-sm font-bold">{i + 1}</span>
                          <div>
                            <p className="font-semibold text-navy-800 text-sm">{mod.title}</p>
                            <p className="text-xs text-muted">{mod.duration} • {mod.topics.length} topics</p>
                          </div>
                        </div>
                        <ChevronDown className={`w-5 h-5 text-muted transition-transform ${expandedModule === i ? "rotate-180" : ""}`} />
                      </button>
                      {expandedModule === i && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="px-5 pb-4 pl-16">
                          <ul className="space-y-2">
                            {mod.topics.map((t) => (
                              <li key={t} className="flex items-center gap-2 text-sm text-navy-600">
                                <BookOpen className="w-3 h-3 text-muted shrink-0" /> {t}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <FadeIn delay={0.2}>
                <div className="bg-surface rounded-2xl p-6 border border-border sticky top-24">
                  <div className="text-center mb-6">
                    <p className="text-sm line-through text-muted">₹{course.originalPrice?.toLocaleString()}</p>
                    <p className="text-3xl font-bold text-navy-800 font-heading">₹{course.price.toLocaleString()}</p>
                    <p className="text-xs text-accent-600 font-medium mt-1">
                      Save ₹{((course.originalPrice || 0) - course.price).toLocaleString()}
                    </p>
                  </div>

                  <Link href="/contact" className="block w-full py-3 gradient-primary text-white rounded-xl font-semibold text-center hover:shadow-lg transition-all mb-3">
                    Enroll Now
                  </Link>
                  <Link href="/contact" className="block w-full py-3 border border-border text-navy-600 rounded-xl font-semibold text-center hover:bg-white transition-colors mb-6">
                    Talk to Advisor
                  </Link>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-navy-600"><Clock className="w-4 h-4 text-muted" /> {course.duration} program</div>
                    <div className="flex items-center gap-2 text-navy-600"><Users className="w-4 h-4 text-muted" /> {course.enrollmentCount}+ students</div>
                    <div className="flex items-center gap-2 text-navy-600"><Star className="w-4 h-4 text-amber-400" /> {course.rating}/5 rating</div>
                    <div className="flex items-center gap-2 text-navy-600"><Award className="w-4 h-4 text-muted" /> {course.level} level</div>
                  </div>

                  <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
                    <div className="flex items-center gap-2 mb-1">
                      <Shield className="w-4 h-4 text-amber-600" />
                      <span className="text-xs font-bold text-amber-800">Certification</span>
                    </div>
                    <p className="text-xs text-amber-700">{course.certification}</p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
