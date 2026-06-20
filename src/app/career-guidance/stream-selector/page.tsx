"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle, Sparkles, BarChart3, BookOpen } from "lucide-react";
import { ACADEMIC_STREAMS, INTEREST_TAGS, BOARDS } from "@/lib/constants";

type Step = 1 | 2 | 3 | 4;

const streamResults: Record<string, { courses: string[]; careers: string[]; reasoning: string }> = {
  Science: {
    courses: ["B.Tech/B.E.", "B.Sc.", "MBBS/BDS", "B.Pharm", "BCA", "B.Sc. Agriculture"],
    careers: ["Software Engineer", "Data Scientist", "Doctor", "Research Scientist", "Pharmacist", "Architect"],
    reasoning: "Your strong marks in science subjects and analytical interests make Science the ideal stream. It opens doors to engineering, medicine, and research fields.",
  },
  Commerce: {
    courses: ["B.Com", "BBA", "CA/CMA", "BBA-LLB", "B.Sc. Economics", "BBA Finance"],
    careers: ["Chartered Accountant", "Investment Banker", "Business Analyst", "Financial Planner", "Entrepreneur", "Tax Consultant"],
    reasoning: "Your interest in business and numbers aligns well with Commerce. This stream offers excellent career opportunities in finance, management, and entrepreneurship.",
  },
  Arts: {
    courses: ["BA (Hons)", "BA-LLB", "B.Des", "BFA", "BA Mass Communication", "BA Psychology"],
    careers: ["Lawyer", "Journalist", "UX Designer", "Civil Servant (IAS/IPS)", "Psychologist", "Content Creator"],
    reasoning: "Your creative and analytical interests make Arts a great fit. This stream opens pathways to law, media, design, civil services, and creative professions.",
  },
  Engineering: {
    courses: ["B.Tech CS", "B.Tech Mechanical", "B.Tech Electrical", "B.Tech Civil", "B.Tech AI/ML", "B.Tech Robotics"],
    careers: ["Software Developer", "Mechanical Engineer", "AI/ML Engineer", "Civil Engineer", "Robotics Engineer", "Product Manager"],
    reasoning: "Your technical aptitude and problem-solving interests strongly indicate Engineering. This field offers high-demand careers in technology and innovation.",
  },
  Medical: {
    courses: ["MBBS", "BDS", "BAMS/BHMS", "B.Sc Nursing", "BPT (Physiotherapy)", "B.Pharm"],
    careers: ["Doctor/Surgeon", "Dentist", "Physiotherapist", "Pharmacist", "Healthcare Administrator", "Medical Researcher"],
    reasoning: "Your interest in healthcare and strong biology aptitude make Medical the recommended stream. Medicine offers stable, impactful careers worldwide.",
  },
};

export default function StreamSelectorPage() {
  const [step, setStep] = useState<Step>(1);
  const [marks, setMarks] = useState<string>("");
  const [board, setBoard] = useState<string>("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : prev.length < 5 ? [...prev, interest] : prev
    );
  };

  const calculateResult = () => {
    const marksNum = parseFloat(marks);
    const techInterests = selectedInterests.filter((i) => ["Technology", "Data Science", "AI & Machine Learning", "Cybersecurity", "Robotics"].includes(i));
    const medInterests = selectedInterests.filter((i) => ["Healthcare", "Biotechnology", "Pharmacy"].includes(i));
    const bizInterests = selectedInterests.filter((i) => ["Business", "Finance", "Marketing"].includes(i));
    const artInterests = selectedInterests.filter((i) => ["Design", "Media", "Music", "Journalism", "Psychology"].includes(i));

    if (medInterests.length >= 2 && marksNum >= 85) return "Medical";
    if (techInterests.length >= 2 && marksNum >= 70) return "Engineering";
    if (techInterests.length >= 1 && marksNum >= 60) return "Science";
    if (bizInterests.length >= 2) return "Commerce";
    if (artInterests.length >= 2) return "Arts";
    if (marksNum >= 80) return "Science";
    if (marksNum >= 60) return "Commerce";
    return "Arts";
  };

  const handleNext = () => {
    if (step === 3) {
      const r = calculateResult();
      setResult(r);
      setStep(4);
    } else {
      setStep((s) => Math.min(s + 1, 4) as Step);
    }
  };

  const canProceed = () => {
    if (step === 1) return marks !== "" && parseFloat(marks) > 0 && parseFloat(marks) <= 100;
    if (step === 2) return board !== "";
    if (step === 3) return selectedInterests.length >= 2;
    return true;
  };

  return (
    <>
      <section className="pt-32 pb-12 gradient-hero relative overflow-hidden isolate">
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <h1 className="heading-xl text-white mb-4">Stream Selector</h1>
            <p className="text-lg text-white/70">Answer a few questions and we&apos;ll recommend the best academic stream for you.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      <section className="section-padding bg-white">
        <div className="container-main max-w-2xl mx-auto">
          {/* Progress */}
          <div className="flex items-center gap-2 mb-10">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex-1 flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all ${
                  s < step ? "bg-accent-500 text-white" : s === step ? "gradient-primary text-white shadow-md" : "bg-surface text-muted border border-border"
                }`}>
                  {s < step ? <CheckCircle className="w-4 h-4" /> : s}
                </div>
                {s < 4 && <div className={`flex-1 h-1 rounded-full transition-all ${s < step ? "bg-accent-400" : "bg-border"}`} />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="heading-lg text-navy-800 mb-2">What are your marks?</h2>
                <p className="text-muted mb-6">Enter your overall percentage in your last exam (Grade 10 or 12).</p>
                <input type="number" min="0" max="100" step="0.1" value={marks} onChange={(e) => setMarks(e.target.value)} placeholder="e.g. 85.5"
                  className="w-full px-6 py-4 border-2 border-border rounded-2xl text-2xl font-heading text-navy-800 focus:outline-none focus:border-navy-400 transition-colors text-center" />
                <p className="text-xs text-muted text-center mt-2">Enter a percentage between 0 and 100</p>
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="heading-lg text-navy-800 mb-2">Select your board</h2>
                <p className="text-muted mb-6">Which education board did you study under?</p>
                <div className="grid grid-cols-2 gap-3">
                  {BOARDS.map((b) => (
                    <button key={b} onClick={() => setBoard(b)}
                      className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                        board === b ? "border-navy-500 bg-navy-50 text-navy-700" : "border-border hover:border-navy-300 text-navy-600"
                      }`}>{b}</button>
                  ))}
                </div>
              </motion.div>
            )}
            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="heading-lg text-navy-800 mb-2">What interests you?</h2>
                <p className="text-muted mb-6">Select 2-5 areas that excite you the most.</p>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_TAGS.map((tag) => (
                    <button key={tag} onClick={() => toggleInterest(tag)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedInterests.includes(tag) ? "bg-navy-600 text-white shadow-md" : "bg-surface border border-border text-navy-600 hover:border-navy-300"
                      }`}>{tag}</button>
                  ))}
                </div>
                <p className="text-xs text-muted mt-3">{selectedInterests.length}/5 selected (minimum 2)</p>
              </motion.div>
            )}
            {step === 4 && result && (
              <motion.div key="s4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="heading-lg text-navy-800 mb-2">Your Recommended Stream</h2>
                  <div className="inline-flex items-center gap-2 px-6 py-3 bg-accent-50 border border-accent-200 rounded-full">
                    <span className="text-2xl font-bold text-accent-600 font-heading">{result}</span>
                  </div>
                </div>

                <div className="bg-surface rounded-2xl p-6 border border-border mb-6">
                  <h3 className="font-heading font-semibold text-navy-800 mb-3 flex items-center gap-2"><BookOpen className="w-5 h-5 text-accent-500" /> Why this stream?</h3>
                  <p className="text-sm text-muted leading-relaxed">{streamResults[result].reasoning}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-white rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-navy-800 mb-3 text-sm">Recommended Courses</h4>
                    <ul className="space-y-2">
                      {streamResults[result].courses.map((c) => (
                        <li key={c} className="flex items-center gap-2 text-sm text-navy-600"><CheckCircle className="w-4 h-4 text-accent-500 shrink-0" /> {c}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-navy-800 mb-3 text-sm">Career Opportunities</h4>
                    <ul className="space-y-2">
                      {streamResults[result].careers.map((c) => (
                        <li key={c} className="flex items-center gap-2 text-sm text-navy-600"><BarChart3 className="w-4 h-4 text-navy-400 shrink-0" /> {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/career-guidance/career-mapper" className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 gradient-primary text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                    Explore Career Mapper <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button onClick={() => { setStep(1); setResult(null); setMarks(""); setBoard(""); setSelectedInterests([]); }}
                    className="flex-1 px-6 py-3 border border-border text-navy-600 rounded-xl font-semibold hover:bg-surface transition-colors">
                    Try Again
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          {step < 4 && (
            <div className="flex justify-between mt-10">
              <button onClick={() => setStep((s) => Math.max(s - 1, 1) as Step)} disabled={step === 1}
                className="px-5 py-2.5 border border-border text-navy-600 rounded-xl font-medium hover:bg-surface transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button onClick={handleNext} disabled={!canProceed()}
                className="px-6 py-2.5 gradient-primary text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2">
                {step === 3 ? "Get Results" : "Next"} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
