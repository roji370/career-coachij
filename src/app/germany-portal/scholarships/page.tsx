"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Award, Calendar, ArrowRight, Globe, X, Clock } from "lucide-react";
import { SAMPLE_SCHOLARSHIPS } from "@/lib/constants";
import { formatCurrency, daysUntil } from "@/lib/utils";

export default function ScholarshipsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [countryFilter, setCountryFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return SAMPLE_SCHOLARSHIPS.filter((s) => {
      const matchSearch = searchQuery === "" || s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.provider.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCountry = countryFilter === "all" || s.country === countryFilter;
      return matchSearch && matchCountry;
    });
  }, [searchQuery, countryFilter]);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 gradient-hero relative overflow-hidden isolate">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none"><div className="absolute top-20 right-20 w-72 h-72 bg-accent-400 rounded-full blur-[100px] opacity-10" /></div>
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
              <Link href="/" className="hover:text-white/70">Home</Link><span>/</span>
              <Link href="/germany-portal" className="hover:text-white/70">Germany Portal</Link><span>/</span>
              <span className="text-white/80">Scholarships</span>
            </nav>
            <h1 className="heading-xl text-white mb-4">Scholarship Database</h1>
            <p className="text-lg text-white/70 max-w-2xl">Find scholarships for studying in Germany, Austria, and Luxembourg. Filter by eligibility and deadlines.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-surface to-transparent" />
      </section>

      {/* Filters */}
      <section className="py-6 bg-surface sticky top-[64px] z-30 border-b border-border">
        <div className="container-main flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <input type="text" placeholder="Search scholarships..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
          </div>
          <select value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)}
            className="px-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400 cursor-pointer">
            <option value="all">All Countries</option>
            <option value="Germany">🇩🇪 Germany</option>
            <option value="Austria">🇦🇹 Austria</option>
            <option value="Luxembourg">🇱🇺 Luxembourg</option>
          </select>
        </div>
      </section>

      {/* Results */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <p className="text-sm text-muted mb-6">Showing <span className="font-semibold text-navy-700">{filtered.length}</span> scholarships</p>
          <div className="space-y-4">
            {filtered.map((sch, i) => {
              const days = daysUntil(sch.deadline);
              return (
                <motion.div key={sch.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl border border-border p-6 card-hover">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="font-heading font-semibold text-navy-800 text-lg">{sch.name}</h3>
                        <span className="px-2.5 py-0.5 bg-navy-50 text-navy-600 rounded-full text-xs font-medium">
                          {sch.country === "Germany" ? "🇩🇪" : "🇦🇹"} {sch.country}
                        </span>
                      </div>
                      <p className="text-sm text-muted leading-relaxed mb-3 max-w-2xl">{sch.description}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-muted">
                        <span className="flex items-center gap-1"><Award className="w-3 h-3" /> {sch.provider}</span>
                        <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {sch.degreeLevel.join(", ")}</span>
                        <span className={`flex items-center gap-1 font-medium ${days <= 30 ? "text-red-500" : days <= 90 ? "text-amber-500" : "text-accent-600"}`}>
                          <Clock className="w-3 h-3" /> {days} days left
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-3 shrink-0">
                      {sch.amount && (
                        <div className="text-right">
                          <p className="text-2xl font-bold text-accent-600 font-heading">{formatCurrency(sch.amount)}</p>
                          <p className="text-xs text-muted">per month</p>
                        </div>
                      )}
                      <div className="flex gap-2">
                        <Link href="/scholarship-checker" className="px-4 py-2 border border-navy-200 text-navy-600 rounded-lg text-sm font-medium hover:bg-navy-50 transition-colors">
                          Check Eligibility
                        </Link>
                        <a href={sch.applicationUrl} target="_blank" rel="noopener noreferrer"
                          className="px-4 py-2 gradient-primary text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all flex items-center gap-1">
                          Apply <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
