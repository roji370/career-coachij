"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, MapPin, GraduationCap, Globe, Filter, ArrowRight, Building2, X } from "lucide-react";
import { SAMPLE_UNIVERSITIES } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

export default function UniversitiesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [countryFilter, setCountryFilter] = useState<string>("all");
  const [degreeLevelFilter, setDegreeLevelFilter] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return SAMPLE_UNIVERSITIES.filter((u) => {
      const matchesSearch =
        searchQuery === "" ||
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.city.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCountry = countryFilter === "all" || u.country === countryFilter;
      const matchesDegree = degreeLevelFilter === "all" || u.degreeLevel === degreeLevelFilter;
      return matchesSearch && matchesCountry && matchesDegree;
    });
  }, [searchQuery, countryFilter, degreeLevelFilter]);

  const clearFilters = () => {
    setSearchQuery("");
    setCountryFilter("all");
    setDegreeLevelFilter("all");
  };

  const hasActiveFilters = searchQuery || countryFilter !== "all" || degreeLevelFilter !== "all";

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 gradient-hero relative overflow-hidden isolate">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-72 h-72 bg-accent-400 rounded-full blur-[100px] opacity-10" />
        </div>
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
              <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
              <span>/</span>
              <Link href="/germany-portal" className="hover:text-white/70 transition-colors">Germany Portal</Link>
              <span>/</span>
              <span className="text-white/80">Universities</span>
            </nav>
            <h1 className="heading-xl text-white mb-4">University Listings</h1>
            <p className="text-lg text-white/70 max-w-2xl">Browse public universities across Germany, Austria, and Luxembourg. Filter by country, course, and degree level.</p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-surface to-transparent" />
      </section>

      {/* Search & Filters */}
      <section className="py-8 bg-surface sticky top-[64px] z-30 border-b border-border">
        <div className="container-main">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
              <input
                type="text"
                placeholder="Search universities, courses, or cities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400 focus:border-transparent transition-all"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value)}
                className="px-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400 appearance-none cursor-pointer min-w-[140px]"
              >
                <option value="all">All Countries</option>
                <option value="Germany">🇩🇪 Germany</option>
                <option value="Austria">🇦🇹 Austria</option>
                <option value="Luxembourg">🇱🇺 Luxembourg</option>
              </select>
              <select
                value={degreeLevelFilter}
                onChange={(e) => setDegreeLevelFilter(e.target.value)}
                className="px-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400 appearance-none cursor-pointer min-w-[140px]"
              >
                <option value="all">All Degrees</option>
                <option value="Bachelor">Bachelor</option>
                <option value="Master">Master</option>
                <option value="PhD">PhD</option>
              </select>
              {hasActiveFilters && (
                <button onClick={clearFilters} className="px-4 py-3 bg-red-50 text-red-600 border border-red-200 rounded-xl text-sm font-medium hover:bg-red-100 transition-colors flex items-center gap-1">
                  <X className="w-4 h-4" /> Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted">
              Showing <span className="font-semibold text-navy-700">{filtered.length}</span> universities
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <Building2 className="w-16 h-16 text-muted-light mx-auto mb-4" />
              <h3 className="heading-md text-navy-700 mb-2">No universities found</h3>
              <p className="text-muted mb-4">Try adjusting your search or filters.</p>
              <button onClick={clearFilters} className="px-5 py-2 bg-navy-600 text-white rounded-lg text-sm font-medium hover:bg-navy-700 transition-colors">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((uni, i) => (
                <motion.div
                  key={uni.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl border border-border card-hover overflow-hidden group"
                >
                  {/* Color bar */}
                  <div className="h-2 gradient-primary" />

                  <div className="p-6">
                    {/* Country flag + ranking */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 bg-navy-50 rounded-full text-xs font-medium text-navy-600">
                        {uni.country === "Germany" ? "🇩🇪" : uni.country === "Austria" ? "🇦🇹" : "🇱🇺"} {uni.country}
                      </span>
                      {uni.ranking && (
                        <span className="text-xs text-muted">#{uni.ranking} Ranked</span>
                      )}
                    </div>

                    <h3 className="font-heading font-semibold text-navy-800 mb-2 group-hover:text-navy-600 transition-colors">
                      {uni.name}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-muted mb-3">
                      <MapPin className="w-3 h-3" /> {uni.city}
                      <span className="mx-1">•</span>
                      <GraduationCap className="w-3 h-3" /> {uni.degreeLevel}
                    </div>

                    <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-2">
                      {uni.description}
                    </p>

                    {/* Details */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-surface rounded-lg p-3">
                        <p className="text-xs text-muted mb-1">Course</p>
                        <p className="text-sm font-medium text-navy-700">{uni.course}</p>
                      </div>
                      <div className="bg-surface rounded-lg p-3">
                        <p className="text-xs text-muted mb-1">Tuition</p>
                        <p className="text-sm font-medium text-accent-600">
                          {uni.tuition === 0 ? "Free ✅" : `${formatCurrency(uni.tuition ?? 0)}/sem`}
                        </p>
                      </div>
                      <div className="bg-surface rounded-lg p-3">
                        <p className="text-xs text-muted mb-1">Language</p>
                        <p className="text-sm font-medium text-navy-700">{uni.language}</p>
                      </div>
                      <div className="bg-surface rounded-lg p-3">
                        <p className="text-xs text-muted mb-1">Duration</p>
                        <p className="text-sm font-medium text-navy-700">{uni.duration}</p>
                      </div>
                    </div>

                    {uni.scholarship && (
                      <div className="flex items-center gap-2 px-3 py-2 bg-accent-50 rounded-lg mb-4">
                        <span className="text-xs text-accent-700 font-medium">💰 {uni.scholarship} available</span>
                      </div>
                    )}

                    <a
                      href={uni.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 w-full justify-center px-4 py-2.5 gradient-primary text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
                    >
                      Visit University <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
