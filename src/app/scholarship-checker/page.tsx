"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, ArrowLeft, CheckCircle, Award, Clock, Globe, Sparkles, AlertCircle } from "lucide-react";
import { SAMPLE_SCHOLARSHIPS, ACADEMIC_STREAMS, BOARDS, CATEGORIES } from "@/lib/constants";
import { daysUntil, formatCurrency } from "@/lib/utils";
import type { ScholarshipMatch } from "@/types";

type Step = 1 | 2 | 3 | 4;

export default function ScholarshipCheckerPage() {
  const [step, setStep] = useState<Step>(1);
  const [marks, setMarks] = useState("");
  const [stream, setStream] = useState("");
  const [board, setBoard] = useState("");
  const [category, setCategory] = useState("");
  const [age, setAge] = useState("");
  const [country, setCountry] = useState("");
  const [degreeLevel, setDegreeLevel] = useState("");
  const [results, setResults] = useState<ScholarshipMatch[]>([]);

  const calculateEligibility = () => {
    const marksNum = parseFloat(marks);
    const ageNum = parseInt(age);

    const matches: ScholarshipMatch[] = SAMPLE_SCHOLARSHIPS.map((sch) => {
      let score = 0;
      const matched: string[] = [];
      const unmatched: string[] = [];

      // Check marks
      if (sch.eligibility.minMarks) {
        if (marksNum >= sch.eligibility.minMarks) { score += 30; matched.push(`Marks ≥ ${sch.eligibility.minMarks}%`); }
        else { unmatched.push(`Requires ${sch.eligibility.minMarks}% (you have ${marksNum}%)`); }
      } else { score += 30; matched.push("No minimum marks required"); }

      // Check age
      if (sch.eligibility.maxAge) {
        if (ageNum <= sch.eligibility.maxAge) { score += 15; matched.push(`Age ≤ ${sch.eligibility.maxAge}`); }
        else { unmatched.push(`Max age ${sch.eligibility.maxAge} (you are ${ageNum})`); }
      } else { score += 15; matched.push("No age restriction"); }

      // Check stream
      if (sch.eligibility.streams && sch.eligibility.streams.length > 0) {
        if (sch.eligibility.streams.includes(stream)) { score += 25; matched.push(`${stream} stream accepted`); }
        else { unmatched.push(`Requires: ${sch.eligibility.streams.join(", ")}`); }
      } else { score += 25; matched.push("All streams accepted"); }

      // Check country match
      if (country === "" || sch.country.toLowerCase() === country.toLowerCase()) {
        score += 15; matched.push(`Available in ${sch.country}`);
      } else { score += 5; matched.push(`Available in ${sch.country} (not your preference)`); }

      // Check degree level
      if (degreeLevel && sch.degreeLevel.includes(degreeLevel as "Bachelor" | "Master" | "PhD")) {
        score += 15; matched.push(`${degreeLevel} level available`);
      } else if (!degreeLevel) {
        score += 10;
      } else {
        unmatched.push(`Available for: ${sch.degreeLevel.join(", ")}`);
      }

      const confidence = Math.min(100, Math.round(score));
      let status: "Eligible" | "Partially Eligible" | "Not Eligible" = "Not Eligible";
      if (confidence >= 80) status = "Eligible";
      else if (confidence >= 50) status = "Partially Eligible";

      return {
        scholarship: sch,
        confidencePercentage: confidence,
        eligibilityStatus: status,
        matchedCriteria: matched,
        unmatchedCriteria: unmatched,
      };
    }).sort((a, b) => b.confidencePercentage - a.confidencePercentage);

    setResults(matches);
    setStep(4);
  };

  const canProceed = () => {
    if (step === 1) return marks !== "" && parseFloat(marks) > 0 && stream !== "";
    if (step === 2) return board !== "" && category !== "" && age !== "";
    if (step === 3) return true;
    return true;
  };

  const handleNext = () => {
    if (step === 3) calculateEligibility();
    else setStep((s) => Math.min(s + 1, 4) as Step);
  };

  const reset = () => { setStep(1); setMarks(""); setStream(""); setBoard(""); setCategory(""); setAge(""); setCountry(""); setDegreeLevel(""); setResults([]); };

  return (
    <>
      <section className="pt-32 pb-12 gradient-hero relative overflow-hidden isolate">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none"><div className="absolute top-20 right-20 w-72 h-72 bg-accent-400 rounded-full blur-[100px] opacity-10" /></div>
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-500/20 text-accent-300 rounded-full text-sm font-medium border border-accent-500/30 mb-6">
              <Sparkles className="w-4 h-4" /> Smart Matching
            </span>
            <h1 className="heading-xl text-white mb-4">Scholarship Eligibility Checker</h1>
            <p className="text-lg text-white/70">Enter your academic details and we&apos;ll match you with scholarships you&apos;re eligible for.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      <section className="section-padding bg-white">
        <div className="container-main max-w-2xl mx-auto">
          {/* Progress */}
          <div className="flex items-center gap-2 mb-10">
            {[
              { n: 1, label: "Academics" },
              { n: 2, label: "Personal" },
              { n: 3, label: "Preferences" },
              { n: 4, label: "Results" },
            ].map((s) => (
              <div key={s.n} className="flex-1 flex flex-col items-center gap-1">
                <div className="flex items-center w-full gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all ${
                    s.n < step ? "bg-accent-500 text-white" : s.n === step ? "gradient-primary text-white shadow-md" : "bg-surface text-muted border border-border"
                  }`}>
                    {s.n < step ? <CheckCircle className="w-4 h-4" /> : s.n}
                  </div>
                  {s.n < 4 && <div className={`flex-1 h-1 rounded-full ${s.n < step ? "bg-accent-400" : "bg-border"}`} />}
                </div>
                <span className="text-[10px] text-muted">{s.label}</span>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div>
                  <h2 className="heading-lg text-navy-800 mb-1">Academic Details</h2>
                  <p className="text-muted text-sm">Tell us about your academic background.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">Overall Marks (%) *</label>
                  <input type="number" min="0" max="100" step="0.1" value={marks} onChange={(e) => setMarks(e.target.value)} placeholder="e.g. 85"
                    className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">Stream *</label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {ACADEMIC_STREAMS.map((s) => (
                      <button key={s} onClick={() => setStream(s)}
                        className={`py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${stream === s ? "border-navy-500 bg-navy-50 text-navy-700" : "border-border hover:border-navy-300 text-navy-600"}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div>
                  <h2 className="heading-lg text-navy-800 mb-1">Personal Information</h2>
                  <p className="text-muted text-sm">Some scholarships have eligibility based on personal criteria.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">Board *</label>
                    <select value={board} onChange={(e) => setBoard(e.target.value)}
                      className="w-full px-4 py-3 border border-border rounded-xl text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy-400">
                      <option value="">Select board</option>
                      {BOARDS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">Category *</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 border border-border rounded-xl text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy-400">
                      <option value="">Select category</option>
                      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">Age *</label>
                  <input type="number" min="15" max="50" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g. 22"
                    className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div>
                  <h2 className="heading-lg text-navy-800 mb-1">Preferences</h2>
                  <p className="text-muted text-sm">Optional — helps us find better matches.</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">Preferred Country</label>
                  <select value={country} onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-4 py-3 border border-border rounded-xl text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy-400">
                    <option value="">Any country</option>
                    <option value="Germany">🇩🇪 Germany</option>
                    <option value="Austria">🇦🇹 Austria</option>
                    <option value="Luxembourg">🇱🇺 Luxembourg</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">Degree Level</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Bachelor", "Master", "PhD"].map((d) => (
                      <button key={d} onClick={() => setDegreeLevel(d)}
                        className={`py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${degreeLevel === d ? "border-navy-500 bg-navy-50 text-navy-700" : "border-border hover:border-navy-300 text-navy-600"}`}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="s4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="heading-lg text-navy-800 mb-2">Your Scholarship Matches</h2>
                  <p className="text-muted">
                    Found <span className="font-semibold text-accent-600">{results.filter((r) => r.eligibilityStatus === "Eligible").length}</span> eligible
                    and <span className="font-semibold text-amber-600">{results.filter((r) => r.eligibilityStatus === "Partially Eligible").length}</span> partially eligible scholarships
                  </p>
                </div>

                <div className="space-y-4">
                  {results.map((match, i) => {
                    const sch = match.scholarship;
                    const days = daysUntil(sch.deadline);
                    return (
                      <motion.div key={sch.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                        className="bg-surface rounded-2xl border border-border p-5 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-heading font-semibold text-navy-800">{sch.name}</h3>
                            <p className="text-xs text-muted mt-0.5">{sch.provider} • {sch.country}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            match.eligibilityStatus === "Eligible" ? "bg-accent-50 text-accent-600" :
                            match.eligibilityStatus === "Partially Eligible" ? "bg-amber-50 text-amber-600" :
                            "bg-red-50 text-red-600"
                          }`}>{match.eligibilityStatus}</span>
                        </div>

                        {/* Confidence bar */}
                        <div className="mb-3">
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-muted">Match confidence</span>
                            <span className="font-bold text-navy-700">{match.confidencePercentage}%</span>
                          </div>
                          <div className="h-2.5 bg-white rounded-full overflow-hidden border border-border">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${match.confidencePercentage}%` }} transition={{ duration: 1, delay: i * 0.1 }}
                              className={`h-full rounded-full ${
                                match.confidencePercentage >= 80 ? "bg-accent-500" : match.confidencePercentage >= 50 ? "bg-amber-400" : "bg-red-400"
                              }`} />
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 text-xs text-muted mb-3">
                          {sch.amount && <span className="flex items-center gap-1"><Award className="w-3 h-3" /> {formatCurrency(sch.amount)}/mo</span>}
                          <span className={`flex items-center gap-1 font-medium ${days <= 30 ? "text-red-500" : "text-muted"}`}><Clock className="w-3 h-3" /> {days} days left</span>
                          <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {sch.degreeLevel.join(", ")}</span>
                        </div>

                        {/* Matched/Unmatched */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                          <div>
                            {match.matchedCriteria.slice(0, 3).map((c) => (
                              <p key={c} className="text-xs text-accent-600 flex items-center gap-1 mb-0.5"><CheckCircle className="w-3 h-3 shrink-0" />{c}</p>
                            ))}
                          </div>
                          <div>
                            {match.unmatchedCriteria.slice(0, 2).map((c) => (
                              <p key={c} className="text-xs text-red-500 flex items-center gap-1 mb-0.5"><AlertCircle className="w-3 h-3 shrink-0" />{c}</p>
                            ))}
                          </div>
                        </div>

                        <a href={sch.applicationUrl} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-navy-500 hover:text-accent-500 transition-colors">
                          Apply Now <ArrowRight className="w-3 h-3" />
                        </a>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <button onClick={reset} className="flex-1 px-6 py-3 border border-border text-navy-600 rounded-xl font-semibold hover:bg-surface transition-colors">
                    Check Again
                  </button>
                  <Link href="/contact" className="flex-1 px-6 py-3 gradient-primary text-white rounded-xl font-semibold text-center hover:shadow-lg transition-all">
                    Get Expert Help
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          {step < 4 && (
            <div className="flex justify-between mt-10">
              <button onClick={() => setStep((s) => Math.max(s - 1, 1) as Step)} disabled={step === 1}
                className="px-5 py-2.5 border border-border text-navy-600 rounded-xl font-medium hover:bg-surface transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button onClick={handleNext} disabled={!canProceed()}
                className="px-6 py-2.5 gradient-primary text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2">
                {step === 3 ? "Check Eligibility" : "Next"} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
