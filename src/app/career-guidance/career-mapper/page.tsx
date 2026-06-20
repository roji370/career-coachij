"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, ArrowRight, TrendingUp, Briefcase, GraduationCap, Star, ChevronRight } from "lucide-react";
import { INTEREST_TAGS } from "@/lib/constants";

const careerData: Record<string, { title: string; desc: string; salary: string; growth: string; skills: string[]; education: string }[]> = {
  Technology: [
    { title: "Software Engineer", desc: "Design and build software systems and applications.", salary: "₹8-40 LPA", growth: "Very High", skills: ["DSA", "System Design", "JavaScript/Python"], education: "B.Tech CS / BCA + MCA" },
    { title: "Data Scientist", desc: "Analyze data to drive business decisions.", salary: "₹10-35 LPA", growth: "Very High", skills: ["Python", "ML/AI", "Statistics", "SQL"], education: "B.Tech + M.Tech / MS Data Science" },
    { title: "Cybersecurity Analyst", desc: "Protect organizations from cyber threats.", salary: "₹6-25 LPA", growth: "High", skills: ["Network Security", "Ethical Hacking", "SIEM"], education: "B.Tech CS + Security Certifications" },
  ],
  Healthcare: [
    { title: "Doctor (MBBS)", desc: "Diagnose and treat patients.", salary: "₹8-50 LPA", growth: "Stable", skills: ["Clinical Skills", "Diagnosis", "Patient Care"], education: "MBBS + MD/MS Specialization" },
    { title: "Physiotherapist", desc: "Help patients recover movement and manage pain.", salary: "₹4-15 LPA", growth: "High", skills: ["Anatomy", "Exercise Therapy", "Rehabilitation"], education: "BPT (Bachelor of Physiotherapy)" },
  ],
  Business: [
    { title: "Management Consultant", desc: "Advise businesses on strategy and operations.", salary: "₹12-50 LPA", growth: "High", skills: ["Problem Solving", "Analytics", "Communication"], education: "MBA from top B-school" },
    { title: "Financial Analyst", desc: "Analyze financial data for investment decisions.", salary: "₹6-25 LPA", growth: "High", skills: ["Financial Modeling", "Excel", "Valuation"], education: "B.Com/BBA + MBA Finance / CFA" },
  ],
  Design: [
    { title: "UX/UI Designer", desc: "Create intuitive digital experiences.", salary: "₹6-30 LPA", growth: "Very High", skills: ["Figma", "User Research", "Prototyping"], education: "B.Des / Self-taught + Portfolio" },
    { title: "Architect", desc: "Design buildings and spaces.", salary: "₹5-20 LPA", growth: "Medium", skills: ["AutoCAD", "3D Modeling", "Design Thinking"], education: "B.Arch (5 years)" },
  ],
  Law: [
    { title: "Corporate Lawyer", desc: "Handle business legal matters.", salary: "₹8-40 LPA", growth: "High", skills: ["Legal Research", "Negotiation", "Contract Law"], education: "BA-LLB / LLB + LLM" },
  ],
  Finance: [
    { title: "Chartered Accountant", desc: "Handle auditing, taxation, and financial advisory.", salary: "₹7-30 LPA", growth: "High", skills: ["Accounting", "Taxation", "Audit"], education: "CA (ICAI) after 12th/Graduation" },
    { title: "Investment Banker", desc: "Facilitate mergers, acquisitions, and capital raising.", salary: "₹15-60 LPA", growth: "High", skills: ["Financial Modeling", "Valuation", "Deal Making"], education: "MBA Finance / CFA" },
  ],
};

export default function CareerMapperPage() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  const toggleInterest = (i: string) => {
    setSelectedInterests((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : prev.length < 3 ? [...prev, i] : prev);
  };

  const results = selectedInterests.flatMap((interest) => careerData[interest] || []);

  return (
    <>
      <section className="pt-32 pb-12 gradient-hero relative overflow-hidden isolate">
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <h1 className="heading-xl text-white mb-4">Career Mapper</h1>
            <p className="text-lg text-white/70">Select your interests and discover matching career paths with salary ranges and growth potential.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      <section className="section-padding bg-white">
        <div className="container-main max-w-4xl mx-auto">
          <h2 className="heading-md text-navy-800 mb-2">Select up to 3 interest areas</h2>
          <p className="text-muted mb-6 text-sm">Choose areas that excite you the most</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {Object.keys(careerData).map((tag) => (
              <button key={tag} onClick={() => { toggleInterest(tag); setShowResults(false); }}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  selectedInterests.includes(tag) ? "bg-navy-600 text-white shadow-md" : "bg-surface border border-border text-navy-600 hover:border-navy-300"
                }`}>{tag}</button>
            ))}
          </div>

          {selectedInterests.length > 0 && !showResults && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <button onClick={() => setShowResults(true)}
                className="px-8 py-3 gradient-primary text-white rounded-full font-semibold hover:shadow-lg transition-all inline-flex items-center gap-2">
                <Compass className="w-5 h-5" /> Map My Career <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {showResults && results.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 className="heading-lg text-navy-800 mb-6">{results.length} Career Paths Found</h3>
              <div className="space-y-4">
                {results.map((career, i) => (
                  <motion.div key={career.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    className="bg-surface rounded-2xl border border-border p-6 hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                      <div>
                        <h4 className="font-heading font-semibold text-navy-800 text-lg">{career.title}</h4>
                        <p className="text-sm text-muted">{career.desc}</p>
                      </div>
                      <div className="flex gap-3 shrink-0">
                        <div className="text-center px-4 py-2 bg-white rounded-xl border border-border">
                          <p className="text-xs text-muted">Salary</p>
                          <p className="text-sm font-bold text-accent-600">{career.salary}</p>
                        </div>
                        <div className="text-center px-4 py-2 bg-white rounded-xl border border-border">
                          <p className="text-xs text-muted">Growth</p>
                          <p className={`text-sm font-bold ${career.growth === "Very High" ? "text-accent-600" : career.growth === "High" ? "text-blue-600" : "text-amber-600"}`}>
                            {career.growth}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {career.skills.map((s) => (
                        <span key={s} className="px-3 py-1 bg-navy-50 text-navy-600 rounded-full text-xs font-medium">{s}</span>
                      ))}
                    </div>
                    <p className="text-xs text-muted flex items-center gap-1"><GraduationCap className="w-3 h-3" /> {career.education}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 gradient-primary text-white rounded-full font-semibold hover:shadow-lg transition-all">
                  Get Personalized Guidance <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
