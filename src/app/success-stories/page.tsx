"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Star, Filter, ArrowRight, X, Play, Quote } from "lucide-react";
import { SAMPLE_STORIES } from "@/lib/constants";

export default function SuccessStoriesPage() {
  const [countryFilter, setCountryFilter] = useState<string>("all");
  const [degreeLevelFilter, setDegreeLevelFilter] = useState<string>("all");
  const [selectedStory, setSelectedStory] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return SAMPLE_STORIES.filter((s) => {
      const matchCountry = countryFilter === "all" || s.country === countryFilter;
      const matchDegree = degreeLevelFilter === "all" || s.degreeLevel === degreeLevelFilter;
      return matchCountry && matchDegree;
    });
  }, [countryFilter, degreeLevelFilter]);

  const activeStory = selectedStory ? SAMPLE_STORIES.find((s) => s.id === selectedStory) : null;

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 gradient-hero relative overflow-hidden isolate">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none"><div className="absolute top-20 right-20 w-72 h-72 bg-accent-400 rounded-full blur-[100px] opacity-10" /></div>
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-500/20 text-accent-300 rounded-full text-sm font-medium border border-accent-500/30 mb-6">
              <Star className="w-4 h-4" /> Real Stories, Real Results
            </span>
            <h1 className="heading-xl text-white mb-4">Student Success Stories</h1>
            <p className="text-lg text-white/70 leading-relaxed">Hear from students who transformed their lives with our guidance. From India to Europe — every journey is unique.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-surface to-transparent" />
      </section>

      {/* Filters */}
      <section className="py-6 bg-surface border-b border-border">
        <div className="container-main flex gap-4 flex-wrap">
          <select value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)}
            className="px-4 py-2.5 bg-white border border-border rounded-xl text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy-400">
            <option value="all">All Countries</option>
            <option value="Germany">🇩🇪 Germany</option>
            <option value="Austria">🇦🇹 Austria</option>
            <option value="Luxembourg">🇱🇺 Luxembourg</option>
          </select>
          <select value={degreeLevelFilter} onChange={(e) => setDegreeLevelFilter(e.target.value)}
            className="px-4 py-2.5 bg-white border border-border rounded-xl text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy-400">
            <option value="all">All Degrees</option>
            <option value="Bachelor">Bachelor</option>
            <option value="Master">Master</option>
            <option value="Ausbildung">Ausbildung</option>
          </select>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <p className="text-sm text-muted mb-6">Showing {filtered.length} stories</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((story, i) => (
              <motion.div key={story.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl border border-border overflow-hidden card-hover cursor-pointer" onClick={() => setSelectedStory(story.id)}>
                <div className="h-2 gradient-accent" />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-xl">
                      {story.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-navy-800">{story.name}</h3>
                      <p className="text-xs text-muted">{story.degree} • {story.university}</p>
                    </div>
                    {story.featured && <span className="ml-auto px-2 py-0.5 bg-amber-50 text-amber-600 rounded-full text-xs font-semibold">⭐ Featured</span>}
                  </div>
                  <h4 className="font-semibold text-navy-700 mb-2">{story.title}</h4>
                  <blockquote className="text-sm text-muted italic leading-relaxed mb-4">&ldquo;{story.quote}&rdquo;</blockquote>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-navy-50 text-navy-600 rounded-full text-xs font-medium">
                      {story.country === "Germany" ? "🇩🇪" : story.country === "Austria" ? "🇦🇹" : "🇱🇺"} {story.country}
                    </span>
                    <span className="px-3 py-1 bg-accent-50 text-accent-600 rounded-full text-xs font-medium">{story.degreeLevel}</span>
                    <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-medium">{story.year}</span>
                  </div>
                  {story.videoUrl && (
                    <div className="mt-4 flex items-center gap-2 text-sm text-navy-500 font-medium">
                      <Play className="w-4 h-4" /> Watch Video
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Submit Story CTA */}
          <div className="mt-12 text-center">
            <div className="bg-white rounded-2xl border border-border p-8 max-w-2xl mx-auto">
              <h3 className="heading-md text-navy-800 mb-3">Share Your Story</h3>
              <p className="text-muted mb-6">Are you a CareerCoachIJ success story? Share your journey and inspire others!</p>
              <Link href="/success-stories/submit" className="inline-flex items-center gap-2 px-6 py-3 gradient-primary text-white rounded-full font-semibold hover:shadow-lg transition-all">
                Submit Your Story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Story Detail Modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedStory(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h2 className="heading-md text-navy-800">{activeStory.title}</h2>
                <button onClick={() => setSelectedStory(null)} className="p-2 hover:bg-surface rounded-lg"><X className="w-5 h-5" /></button>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-xl">{activeStory.name.charAt(0)}</div>
                  <div>
                    <p className="font-semibold text-navy-800">{activeStory.name}</p>
                    <p className="text-sm text-muted">{activeStory.degree} • {activeStory.university}</p>
                  </div>
                </div>
                <div className="bg-accent-50 rounded-xl p-4 border border-accent-200">
                  <Quote className="w-6 h-6 text-accent-500 mb-2" />
                  <p className="text-accent-800 font-medium italic">&ldquo;{activeStory.quote}&rdquo;</p>
                </div>
                <p className="text-navy-600 leading-relaxed">{activeStory.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-red-50 rounded-xl p-4">
                    <h4 className="font-semibold text-red-700 mb-2 text-sm">Before</h4>
                    <p className="text-sm text-red-600">{activeStory.beforeJourney}</p>
                  </div>
                  <div className="bg-accent-50 rounded-xl p-4">
                    <h4 className="font-semibold text-accent-700 mb-2 text-sm">After</h4>
                    <p className="text-sm text-accent-600">{activeStory.afterJourney}</p>
                  </div>
                </div>
                {activeStory.videoUrl && (
                  <div className="aspect-video rounded-xl overflow-hidden">
                    <iframe src={activeStory.videoUrl} className="w-full h-full" allowFullScreen title={activeStory.title} />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
