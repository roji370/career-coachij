"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Upload, CheckCircle, ArrowRight } from "lucide-react";

export default function SubmitStoryPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-20">
        <div className="container-main max-w-xl mx-auto text-center">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <div className="w-20 h-20 rounded-full bg-accent-50 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-accent-500" />
            </div>
            <h1 className="heading-lg text-navy-800 mb-4">Thank You!</h1>
            <p className="text-muted mb-8">Your story has been submitted successfully. We&apos;ll review it and get back to you soon.</p>
            <Link href="/success-stories" className="inline-flex items-center gap-2 px-6 py-3 gradient-primary text-white rounded-full font-semibold">
              View All Stories <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="pt-32 pb-12 gradient-hero relative overflow-hidden isolate">
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <h1 className="heading-xl text-white mb-4">Share Your Success Story</h1>
            <p className="text-lg text-white/70">Inspire other students by sharing your journey. Your story could change someone&apos;s life!</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent z-[1]" />
      </section>

      <section className="section-padding bg-white">
        <div className="container-main max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">Full Name *</label>
                <input type="text" required placeholder="Your name"
                  className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">Email *</label>
                <input type="email" required placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">Country *</label>
                <select required className="w-full px-4 py-3 border border-border rounded-xl text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy-400">
                  <option value="">Select country</option>
                  <option value="Germany">🇩🇪 Germany</option>
                  <option value="Austria">🇦🇹 Austria</option>
                  <option value="Luxembourg">🇱🇺 Luxembourg</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">Degree / Program *</label>
                <input type="text" required placeholder="e.g. M.Sc. Computer Science"
                  className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1.5">University *</label>
              <input type="text" required placeholder="e.g. Technical University of Munich"
                className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1.5">Your Story *</label>
              <textarea required rows={6} placeholder="Tell us about your journey — how it started, challenges faced, and where you are now..."
                className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400 resize-none" />
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1.5">A Quote from You</label>
              <input type="text" placeholder="One powerful line about your experience"
                className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-700 mb-1.5">Video Testimonial URL (Optional)</label>
              <input type="url" placeholder="YouTube or Vimeo link"
                className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
            </div>

            <button type="submit" className="w-full py-3.5 gradient-primary text-white rounded-xl font-semibold text-base hover:shadow-lg transition-all flex items-center justify-center gap-2">
              <Upload className="w-5 h-5" /> Submit Your Story
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
