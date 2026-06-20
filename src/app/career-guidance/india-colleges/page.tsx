"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Building2, MapPin, Award, ArrowRight, Star, TrendingUp } from "lucide-react";

const colleges = [
  { name: "IIT Bombay", city: "Mumbai", state: "Maharashtra", ranking: 1, type: "IIT", courses: ["Engineering", "Science", "Design"], placement: "₹20-60 LPA", fees: "₹2 Lakh/year" },
  { name: "IIT Delhi", city: "New Delhi", state: "Delhi", ranking: 2, type: "IIT", courses: ["Engineering", "Science", "Management"], placement: "₹18-50 LPA", fees: "₹2 Lakh/year" },
  { name: "IIT Madras", city: "Chennai", state: "Tamil Nadu", ranking: 3, type: "IIT", courses: ["Engineering", "Science", "Data Science"], placement: "₹18-45 LPA", fees: "₹2 Lakh/year" },
  { name: "IIM Ahmedabad", city: "Ahmedabad", state: "Gujarat", ranking: 1, type: "IIM", courses: ["MBA", "PGDM", "Doctoral"], placement: "₹25-70 LPA", fees: "₹23 Lakh total" },
  { name: "BITS Pilani", city: "Pilani", state: "Rajasthan", ranking: 8, type: "Private", courses: ["Engineering", "Pharmacy", "Science"], placement: "₹12-40 LPA", fees: "₹5 Lakh/year" },
  { name: "NIT Trichy", city: "Tiruchirappalli", state: "Tamil Nadu", ranking: 5, type: "NIT", courses: ["Engineering", "Architecture"], placement: "₹10-30 LPA", fees: "₹1.5 Lakh/year" },
  { name: "VIT Vellore", city: "Vellore", state: "Tamil Nadu", ranking: 12, type: "Private", courses: ["Engineering", "Law", "Management"], placement: "₹8-25 LPA", fees: "₹3 Lakh/year" },
  { name: "Delhi University", city: "New Delhi", state: "Delhi", ranking: 6, type: "Central", courses: ["Arts", "Science", "Commerce", "Law"], placement: "₹5-15 LPA", fees: "₹15K/year" },
  { name: "AIIMS Delhi", city: "New Delhi", state: "Delhi", ranking: 1, type: "Medical", courses: ["MBBS", "B.Sc Nursing", "MD/MS"], placement: "₹15-40 LPA", fees: "₹1K/year" },
];

export default function IndiaCollegesPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = useMemo(() => {
    return colleges.filter((c) => {
      const matchSearch = search === "" || c.name.toLowerCase().includes(search.toLowerCase()) || c.city.toLowerCase().includes(search.toLowerCase());
      const matchType = typeFilter === "all" || c.type === typeFilter;
      return matchSearch && matchType;
    });
  }, [search, typeFilter]);

  return (
    <>
      <section className="pt-32 pb-12 gradient-hero relative overflow-hidden isolate">
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
              <Link href="/" className="hover:text-white/70">Home</Link><span>/</span>
              <Link href="/career-guidance" className="hover:text-white/70">Career Guidance</Link><span>/</span>
              <span className="text-white/80">India Colleges</span>
            </nav>
            <h1 className="heading-xl text-white mb-4">India Colleges Explorer</h1>
            <p className="text-lg text-white/70">Explore top colleges across India with rankings, placements, and fee details.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-surface to-transparent" />
      </section>

      <section className="py-6 bg-surface sticky top-[64px] z-30 border-b border-border">
        <div className="container-main flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <input type="text" placeholder="Search colleges or cities..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400" />
          </div>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-3 bg-white border border-border rounded-xl text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy-400">
            <option value="all">All Types</option>
            <option value="IIT">IITs</option>
            <option value="IIM">IIMs</option>
            <option value="NIT">NITs</option>
            <option value="Central">Central Universities</option>
            <option value="Private">Private</option>
            <option value="Medical">Medical</option>
          </select>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-main">
          <div className="space-y-4">
            {filtered.map((c, i) => (
              <motion.div key={c.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl border border-border p-6 card-hover">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-heading font-semibold text-navy-800 text-lg">{c.name}</h3>
                      <span className="px-2 py-0.5 bg-navy-50 text-navy-600 rounded-full text-xs font-medium">{c.type}</span>
                    </div>
                    <p className="text-sm text-muted flex items-center gap-1 mb-2"><MapPin className="w-3 h-3" />{c.city}, {c.state}</p>
                    <div className="flex flex-wrap gap-1">
                      {c.courses.map((course) => (
                        <span key={course} className="px-2 py-0.5 bg-surface text-navy-600 rounded text-xs">{course}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-4 shrink-0">
                    <div className="text-center px-3 py-2 bg-surface rounded-xl">
                      <p className="text-xs text-muted flex items-center gap-1"><Star className="w-3 h-3" />NIRF</p>
                      <p className="text-lg font-bold text-navy-800">#{c.ranking}</p>
                    </div>
                    <div className="text-center px-3 py-2 bg-surface rounded-xl">
                      <p className="text-xs text-muted flex items-center gap-1"><TrendingUp className="w-3 h-3" />Placement</p>
                      <p className="text-sm font-bold text-accent-600">{c.placement}</p>
                    </div>
                    <div className="text-center px-3 py-2 bg-surface rounded-xl">
                      <p className="text-xs text-muted">Fees</p>
                      <p className="text-sm font-bold text-navy-700">{c.fees}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
