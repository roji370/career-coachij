"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Plane, Compass, Award, Star, Search,
  Users, GraduationCap, Globe, Building2,
  ArrowRight, CheckCircle, ChevronRight, Sparkles,
  BookOpen, Shield,
} from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { FEATURES, STATS, SAMPLE_STORIES, SAMPLE_COURSES } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Plane, Compass, Award, Star, Search,
  Users, GraduationCap, Globe, Building2,
};

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  navy: { bg: "bg-navy-50", text: "text-navy-600", border: "border-navy-200" },
  accent: { bg: "bg-accent-50", text: "text-accent-600", border: "border-accent-200" },
  gold: { bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-200" },
};

function FadeInSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ===================== HERO SECTION ===================== */
function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center gradient-hero overflow-hidden isolate">
      {/* Background Pattern — contained to prevent blur bleed */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-400 rounded-full blur-[120px] opacity-10" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-navy-300 rounded-full blur-[150px] opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-500 rounded-full blur-[200px] opacity-[0.06]" />
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-[15%] hidden lg:block"
      >
        <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-3xl border border-white/20">
          🇩🇪
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [8, -8, 8] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/3 right-[8%] hidden lg:block"
      >
        <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-2xl border border-white/20">
          🇦🇹
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-1/3 right-[25%] hidden lg:block"
      >
        <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-xl border border-white/20">
          🇱🇺
        </div>
      </motion.div>

      <div className="container-main relative z-10 py-32 lg:py-40">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="px-4 py-1.5 bg-accent-500/20 text-accent-300 rounded-full text-sm font-medium border border-accent-500/30 backdrop-blur-sm">
              ✨ 22K+ Students Trust Us
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-xl text-white mb-6"
          >
            Affordable Study, Work & Life in{" "}
            <span className="text-accent-400">Germany</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl leading-relaxed"
          >
            Your complete platform for studying abroad, career guidance, scholarships, and professional
            coaching certification. Join thousands of students who have achieved their European dream.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/germany-portal"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-accent-500 text-white rounded-full text-base font-semibold shadow-lg shadow-accent-500/30 hover:bg-accent-600 hover:shadow-xl hover:shadow-accent-500/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Explore Programs
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/scholarship-checker"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 text-white rounded-full text-base font-semibold backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Search className="w-5 h-5" />
              Check Scholarship Eligibility
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-6 text-white/50 text-sm"
          >
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-accent-400" /> Tuition-Free Universities</span>
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-accent-400" /> KHDA Certified</span>
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-accent-400" /> 500+ Students Placed</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient — clean section boundary */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-[1]" />
    </section>
  );
}

/* ===================== FEATURES SECTION ===================== */
function FeaturesSection() {
  return (
    <section className="section-padding bg-white" id="features">
      <div className="container-main">
        <FadeInSection className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-50 text-navy-600 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" /> Our Services
          </span>
          <h2 className="heading-lg text-navy-800">Everything You Need in One Place</h2>
          <p className="text-muted mt-3 max-w-2xl mx-auto">
            From studying abroad to career coaching certification — we&apos;ve got you covered with comprehensive guidance at every step.
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, idx) => {
            const Icon = iconMap[feature.icon] || Star;
            const colors = colorMap[feature.color] || colorMap.navy;
            return (
              <FadeInSection key={feature.href} delay={idx * 0.1}>
                <Link
                  href={feature.href}
                  className="group block p-6 rounded-2xl border border-border hover:border-transparent bg-white hover:shadow-xl hover:shadow-navy-900/8 transition-all duration-300 hover:-translate-y-1 h-full"
                >
                  <div className={`w-12 h-12 rounded-xl ${colors.bg} ${colors.text} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="heading-sm text-navy-800 mb-2 group-hover:text-navy-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-navy-500 group-hover:text-accent-500 transition-colors">
                    Learn more <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ===================== STATS SECTION ===================== */
function StatsSection() {
  return (
    <section className="py-16 gradient-primary relative overflow-hidden">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-[100px] opacity-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-400 rounded-full blur-[120px] opacity-10" />
      </div>
      <div className="container-main relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => {
            const Icon = iconMap[stat.icon] || Users;
            return (
              <FadeInSection key={stat.label} delay={idx * 0.1} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1 font-heading">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-white/60">{stat.label}</p>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ===================== SUCCESS STORIES SECTION ===================== */
function SuccessStoriesSection() {
  const featuredStories = SAMPLE_STORIES.filter((s) => s.featured);
  return (
    <section className="section-padding bg-surface" id="stories">
      <div className="container-main">
        <FadeInSection className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-50 text-accent-600 rounded-full text-sm font-medium mb-4">
            <Star className="w-4 h-4" /> Real Stories
          </span>
          <h2 className="heading-lg text-navy-800">Students Who Made It Happen</h2>
          <p className="text-muted mt-3 max-w-2xl mx-auto">
            Hear from students who transformed their careers and lives with our guidance.
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredStories.map((story, idx) => (
            <FadeInSection key={story.id} delay={idx * 0.15}>
              <div className="bg-white rounded-2xl p-6 border border-border card-hover h-full flex flex-col">
                {/* Avatar & Info */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-semibold text-lg">
                    {story.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-navy-800">{story.name}</p>
                    <p className="text-xs text-muted">{story.degree} • {story.university}</p>
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="text-sm text-navy-600 leading-relaxed mb-4 flex-1 italic">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-navy-50 text-navy-600 rounded-full text-xs font-medium">
                    {story.country === "Germany" ? "🇩🇪" : story.country === "Austria" ? "🇦🇹" : "🇱🇺"} {story.country}
                  </span>
                  <span className="px-3 py-1 bg-accent-50 text-accent-600 rounded-full text-xs font-medium">
                    {story.degreeLevel}
                  </span>
                  <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-medium">
                    {story.year}
                  </span>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection className="text-center mt-10">
          <Link
            href="/success-stories"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-navy-200 text-navy-600 rounded-full font-semibold hover:bg-navy-50 transition-all hover:border-navy-300"
          >
            View All Stories <ArrowRight className="w-4 h-4" />
          </Link>
        </FadeInSection>
      </div>
    </section>
  );
}

/* ===================== SCHOLARSHIP WIDGET ===================== */
function ScholarshipWidget() {
  return (
    <section className="section-padding bg-white" id="scholarship-widget">
      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <FadeInSection>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-50 text-navy-600 rounded-full text-sm font-medium mb-4">
              <Search className="w-4 h-4" /> Quick Check
            </span>
            <h2 className="heading-lg text-navy-800 mb-4">
              Find Scholarships You&apos;re{" "}
              <span className="gradient-text">Eligible For</span>
            </h2>
            <p className="text-muted leading-relaxed mb-6">
              Our smart matching algorithm compares your academic profile against hundreds of scholarships
              to find the best matches for you — in seconds.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Match with 100+ scholarships across Europe",
                "Get eligibility confidence percentage",
                "Real-time deadline tracking",
                "Save results to your profile",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-navy-600">
                  <CheckCircle className="w-5 h-5 text-accent-500 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/scholarship-checker"
              className="inline-flex items-center gap-2 px-7 py-3.5 gradient-primary text-white rounded-full font-semibold shadow-lg shadow-navy-900/20 hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Check My Eligibility <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div className="bg-surface rounded-2xl p-8 border border-border relative overflow-hidden">
              {/* Mock Scholarship Results UI */}
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-heading font-semibold text-navy-800">Sample Results</h3>
                  <span className="px-3 py-1 bg-accent-50 text-accent-600 rounded-full text-xs font-semibold">3 matches</span>
                </div>

                {[
                  { name: "DAAD Scholarship", match: 92, amount: "€934/mo", status: "Eligible" },
                  { name: "Deutschlandstipendium", match: 85, amount: "€300/mo", status: "Eligible" },
                  { name: "Erasmus Mundus", match: 68, amount: "€1,400/mo", status: "Partially" },
                ].map((s) => (
                  <div key={s.name} className="bg-white rounded-xl p-4 border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm text-navy-800">{s.name}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                        s.status === "Eligible" ? "bg-accent-50 text-accent-600" : "bg-amber-50 text-amber-600"
                      }`}>
                        {s.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted">
                      <span>{s.amount}</span>
                      <span className="font-semibold text-navy-600">{s.match}% match</span>
                    </div>
                    <div className="mt-2 h-2 bg-navy-50 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full gradient-accent transition-all duration-1000"
                        style={{ width: `${s.match}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative blur */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent-400/20 rounded-full blur-3xl" />
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}

/* ===================== WHY CHOOSE US ===================== */
function WhyChooseUs() {
  const reasons = [
    {
      icon: GraduationCap,
      title: "Tuition-Free Education",
      description: "Access 400+ public universities in Germany with zero tuition fees for international students.",
    },
    {
      icon: Shield,
      title: "KHDA Certified Programs",
      description: "Our coaching certifications are attested by KHDA Dubai — recognized worldwide.",
    },
    {
      icon: Users,
      title: "22K+ Community",
      description: "Join a thriving community of students and professionals who trust our guidance.",
    },
    {
      icon: BookOpen,
      title: "End-to-End Support",
      description: "From choosing a program to landing in Germany — we guide you at every step.",
    },
  ];

  return (
    <section className="section-padding bg-surface" id="why-us">
      <div className="container-main">
        <FadeInSection className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-50 text-accent-600 rounded-full text-sm font-medium mb-4">
            <Award className="w-4 h-4" /> Why CareerCoachIJ
          </span>
          <h2 className="heading-lg text-navy-800">Trusted by Thousands of Students</h2>
        </FadeInSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, idx) => (
            <FadeInSection key={reason.title} delay={idx * 0.1}>
              <div className="bg-white rounded-2xl p-6 border border-border text-center card-hover h-full">
                <div className="w-14 h-14 rounded-2xl bg-navy-50 text-navy-600 flex items-center justify-center mx-auto mb-4">
                  <reason.icon className="w-7 h-7" />
                </div>
                <h3 className="heading-sm text-navy-800 mb-2">{reason.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{reason.description}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== CTA SECTION ===================== */
function CTASection() {
  return (
    <section className="py-20 gradient-primary relative overflow-hidden">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-accent-400 rounded-full blur-[150px] opacity-10" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-white rounded-full blur-[120px] opacity-10" />
      </div>
      <div className="container-main relative z-10 text-center">
        <FadeInSection>
          <h2 className="heading-lg text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
            Book a free consultation with Irshan Jaffer and get personalized guidance for your study abroad or career goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent-500 text-white rounded-full text-base font-semibold shadow-lg shadow-accent-500/30 hover:bg-accent-600 hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Book Free Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/germany-portal"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white rounded-full text-base font-semibold backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Explore Germany Portal
            </Link>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

/* ===================== HOMEPAGE ===================== */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <SuccessStoriesSection />
      <ScholarshipWidget />
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
