"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Award, Star, Users, CheckCircle, ArrowRight, Shield, BookOpen, Clock, ChevronDown } from "lucide-react";
import { SAMPLE_COURSES } from "@/lib/constants";
import { useState } from "react";

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay }} className={className}>{children}</motion.div>;
}

const faqs = [
  { q: "Is the certification recognized internationally?", a: "Yes, our certifications are attested by KHDA (Knowledge and Human Development Authority) Dubai, making them recognized worldwide. You can use this certification to practice career coaching globally." },
  { q: "Do I need prior experience in coaching?", a: "No! Our programs are designed for beginners. Whether you're a student, working professional, or career changer, you can enroll and start your coaching journey." },
  { q: "What is the duration and schedule?", a: "Programs range from 8-10 weeks with flexible scheduling. We offer live sessions on weekends plus self-paced learning modules you can access anytime." },
  { q: "Is there placement assistance after certification?", a: "Yes, we provide placement assistance including portfolio building, client acquisition strategies, and access to our counselor network." },
  { q: "Can I pay in installments?", a: "Absolutely! We offer EMI options and installment plans. Contact our team for flexible payment arrangements." },
];

export default function CertificationPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 gradient-hero relative overflow-hidden isolate">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-80 h-80 bg-amber-400 rounded-full blur-[120px] opacity-10" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent-400 rounded-full blur-[150px] opacity-10" />
        </div>
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/20 text-amber-300 rounded-full text-sm font-medium border border-amber-500/30 mb-6">
              <Award className="w-4 h-4" /> KHDA & Dubai Attested
            </span>
            <h1 className="heading-xl text-white mb-4">
              Become a Certified <span className="text-accent-400">Career Coach</span>
            </h1>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              Get internationally recognized career coaching certification. Start your coaching practice with KHDA-attested credentials from Admigo Academy.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Link href="#courses" className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent-500 text-white rounded-full font-semibold shadow-lg shadow-accent-500/30 hover:bg-accent-600 transition-all hover:scale-[1.02]">
                View Courses <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 text-white rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-all">
                Talk to Us
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 text-white/50 text-sm">
              <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-amber-400" /> KHDA Certified</span>
              <span className="flex items-center gap-2"><Users className="w-4 h-4 text-accent-400" /> 400+ Coaches Trained</span>
              <span className="flex items-center gap-2"><Star className="w-4 h-4 text-amber-400" /> 4.8/5 Rating</span>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      {/* Instructor */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-50 text-navy-600 rounded-full text-sm font-medium mb-4">
                Your Instructor
              </span>
              <h2 className="heading-lg text-navy-800 mb-4">Irshan Jaffer</h2>
              <p className="text-muted leading-relaxed mb-6">
                Career coach and study abroad consultant with 22,000+ followers on Instagram. Irshan has helped 500+ students
                achieve their dreams of studying in Germany and building successful careers. His coaching methodology combines
                practical experience with proven frameworks.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Students Coached", value: "500+" },
                  { label: "Countries Covered", value: "3" },
                  { label: "Social Following", value: "22K+" },
                  { label: "Years Experience", value: "8+" },
                ].map((s) => (
                  <div key={s.label} className="bg-surface rounded-xl p-4 text-center">
                    <p className="text-xl font-bold text-navy-800 font-heading">{s.value}</p>
                    <p className="text-xs text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-surface rounded-2xl p-8 border border-border">
                <h3 className="heading-md text-navy-800 mb-4">Credentials</h3>
                <ul className="space-y-3">
                  {[
                    "KHDA-attested Career Coach (Dubai)",
                    "Certified International Education Counselor",
                    "Germany Migration Expert",
                    "Admigo Academy Founder",
                    "Featured on multiple education platforms",
                    "Regular speaker at career seminars",
                  ].map((cred) => (
                    <li key={cred} className="flex items-center gap-3 text-sm text-navy-600">
                      <CheckCircle className="w-5 h-5 text-accent-500 shrink-0" /> {cred}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="section-padding bg-surface" id="courses">
        <div className="container-main">
          <FadeIn className="text-center mb-12">
            <h2 className="heading-lg text-navy-800">Our Certification Programs</h2>
            <p className="text-muted mt-3">Choose the program that fits your career goals</p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SAMPLE_COURSES.map((course, i) => (
              <FadeIn key={course.id} delay={i * 0.15}>
                <div className="bg-white rounded-2xl border border-border overflow-hidden card-hover h-full flex flex-col">
                  <div className="h-3 gradient-primary" />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="px-3 py-1 bg-navy-50 text-navy-600 rounded-full text-xs font-medium">{course.level}</span>
                        <h3 className="heading-md text-navy-800 mt-3">{course.title}</h3>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm line-through text-muted">₹{course.originalPrice?.toLocaleString()}</p>
                        <p className="text-2xl font-bold text-accent-600 font-heading">₹{course.price.toLocaleString()}</p>
                      </div>
                    </div>

                    <p className="text-sm text-muted leading-relaxed mb-4">{course.description}</p>

                    <div className="flex flex-wrap gap-3 mb-4 text-xs text-muted">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.duration}</span>
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {course.enrollmentCount} enrolled</span>
                      <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400" /> {course.rating}/5</span>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs font-semibold text-navy-700 mb-2">What&apos;s Included:</p>
                      <div className="grid grid-cols-2 gap-1">
                        {course.features.map((f) => (
                          <span key={f} className="flex items-center gap-1.5 text-xs text-navy-600"><CheckCircle className="w-3 h-3 text-accent-500 shrink-0" />{f}</span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs font-semibold text-navy-700 mb-2">Curriculum:</p>
                      {course.curriculum.map((mod, j) => (
                        <div key={mod.title} className="flex items-center gap-2 py-1.5 border-b border-border-light last:border-0">
                          <span className="w-6 h-6 rounded-full bg-navy-50 text-navy-600 flex items-center justify-center text-xs font-bold shrink-0">{j + 1}</span>
                          <span className="text-sm text-navy-600 flex-1">{mod.title}</span>
                          <span className="text-xs text-muted">{mod.duration}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto pt-4 border-t border-border">
                      <div className="flex items-center gap-2 px-3 py-2 bg-amber-50 rounded-lg mb-4">
                        <Shield className="w-4 h-4 text-amber-600" />
                        <span className="text-xs text-amber-700 font-medium">{course.certification}</span>
                      </div>
                      <Link href={`/certification/${course.id}`} className="block w-full py-3 gradient-primary text-white rounded-xl font-semibold text-center hover:shadow-lg transition-all">
                        Enroll Now
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <FadeIn className="text-center mb-12">
            <h2 className="heading-lg text-navy-800">What Our Graduates Say</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Meera Krishnan", role: "Career Coach, Dubai", quote: "This certification changed my life. I now run a successful coaching practice helping students study abroad." },
              { name: "Rajesh Gupta", role: "Study Abroad Counselor", quote: "The KHDA attestation gives my clients confidence. Best investment in my career." },
              { name: "Fatima Sheikh", role: "Freelance Coach", quote: "From zero coaching experience to 50+ clients in 6 months. The curriculum is incredibly practical." },
            ].map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.1}>
                <div className="bg-surface rounded-2xl p-6 border border-border h-full">
                  <div className="flex gap-1 mb-3">
                    {[1,2,3,4,5].map((s) => <Star key={s} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                  </div>
                  <p className="text-sm text-navy-600 italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold">{t.name.charAt(0)}</div>
                    <div><p className="text-sm font-semibold text-navy-800">{t.name}</p><p className="text-xs text-muted">{t.role}</p></div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-surface">
        <div className="container-main max-w-3xl mx-auto">
          <FadeIn className="text-center mb-12">
            <h2 className="heading-lg text-navy-800">Frequently Asked Questions</h2>
          </FadeIn>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="bg-white rounded-xl border border-border overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left">
                    <span className="font-medium text-navy-800 text-sm pr-4">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-muted shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="px-6 pb-4">
                      <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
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
            <h2 className="heading-lg text-white mb-4">Start Your Coaching Career Today</h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">Join 400+ certified coaches who are making a difference.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-accent-500 text-white rounded-full font-semibold shadow-lg hover:bg-accent-600 transition-all hover:scale-[1.02]">
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
