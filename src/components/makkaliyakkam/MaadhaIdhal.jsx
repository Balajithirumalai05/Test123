import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Calendar, Download, Eye, ChevronRight,
  Newspaper, ArrowRight, Search, X, FileText
} from "lucide-react";
import { API_BASE } from "../../utils/api";
import { usePortal, PORTALS } from "../../context/PortalContext";

const MONTHS_TAMIL = [
  "ஜனவரி", "பிப்ரவரி", "மார்ச்", "ஏப்ரல்", "மே", "ஜூன்",
  "ஜூலை", "ஆகஸ்ட்", "செப்டம்பர்", "அக்டோபர்", "நவம்பர்", "டிசம்பர்"
];
const MONTHS_EN = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

function getAssetUrl(path) {
  if (!path) return null;
  if (path.startsWith("http") || path.startsWith("data:")) return path;
  return `http://localhost:8000${path.startsWith("/") ? "" : "/"}${path}`;
}

export default function MaadhaIdhal() {
  const { setSelectedPortal } = usePortal();
  const [newsletters, setNewsletters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState(null);
  const [search, setSearch] = useState("");
  const [previewPdf, setPreviewPdf] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/newsletters`);
        const data = await res.json();
        setNewsletters(Array.isArray(data) ? data : []);
        if (Array.isArray(data) && data.length > 0) {
          setSelectedYear(String(Math.max(...data.map(n => n.year))));
        }
      } catch {
        setNewsletters([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Group by year
  const years = [...new Set(newsletters.map(n => String(n.year)))].sort((a, b) => b - a);

  // Latest newsletter
  const latest = newsletters.length > 0
    ? newsletters.sort((a, b) => new Date(b.publish_date) - new Date(a.publish_date))[0]
    : null;

  // Filtered: selected year, optionally search
  const filtered = newsletters.filter(n => {
    const matchYear = selectedYear ? String(n.year) === selectedYear : true;
    const matchSearch = search
      ? n.title.toLowerCase().includes(search.toLowerCase()) ||
        MONTHS_TAMIL[n.month - 1].includes(search) ||
        MONTHS_EN[n.month - 1].toLowerCase().includes(search.toLowerCase())
      : true;
    return matchYear && matchSearch;
  }).sort((a, b) => b.month - a.month);

  return (
    <div className="font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-amber-950 to-red-950 pt-32 pb-20 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
          {/* Tamil manuscript pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `repeating-linear-gradient(45deg, #f59e0b 0px, #f59e0b 1px, transparent 1px, transparent 40px)`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 rounded-full px-5 py-2 mb-6">
              <Newspaper className="w-4 h-4 text-amber-400" />
              <span className="text-amber-300 text-sm font-semibold tracking-wider uppercase">மாதாந்திர இதழ்</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
              மாத <span className="text-amber-400">இதழ்</span>
            </h1>
            <p className="text-xl text-slate-300 font-medium max-w-2xl mx-auto">
              தமிழ் அந்தாதி மக்கள் இயக்கத்தின் மாதாந்திர செய்திமடல்
            </p>
            <p className="text-slate-400 mt-2 max-w-xl mx-auto text-sm">
              ஒவ்வொரு மாதமும் எங்கள் செயல்பாடுகள், சிறப்புக் கட்டுரைகள் மற்றும் அறிவிப்புகளுடன்
            </p>
          </motion.div>
        </div>
      </section>

      {/* Latest Issue Spotlight */}
      {latest && !loading && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-8 bg-amber-500 rounded-full" />
              <h2 className="text-2xl font-black text-slate-900">சமீபத்திய இதழ்</h2>
              <div className="bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Latest</div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-slate-900 to-amber-900 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="flex flex-col md:flex-row items-stretch">
                {/* Cover */}
                <div className="md:w-72 h-64 md:h-auto relative flex-shrink-0">
                  {latest.cover_image_path ? (
                    <img
                      src={getAssetUrl(latest.cover_image_path)}
                      alt={latest.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-amber-800 to-amber-950 flex flex-col items-center justify-center gap-4 p-8">
                      <div className="w-20 h-20 bg-amber-500/20 rounded-2xl flex items-center justify-center border border-amber-500/30">
                        <FileText className="w-10 h-10 text-amber-300" />
                      </div>
                      <div className="text-center">
                        <div className="text-amber-300 font-black text-3xl">{MONTHS_TAMIL[latest.month - 1]}</div>
                        <div className="text-amber-400/70 text-lg font-bold">{latest.year}</div>
                      </div>
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg">
                    {MONTHS_TAMIL[latest.month - 1]} {latest.year}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black text-white mb-4 leading-tight">{latest.title}</h3>
                    {latest.description && (
                      <p className="text-slate-300 leading-relaxed mb-6">{latest.description}</p>
                    )}
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>வெளியீட்டு தேதி: {latest.publish_date}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-8">
                    <a
                      href={getAssetUrl(latest.pdf_path)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-6 py-3 rounded-xl transition-colors shadow-lg"
                    >
                      <Eye className="w-5 h-5" />
                      இதழை படிக்க
                    </a>
                    <a
                      href={getAssetUrl(latest.pdf_path)}
                      download
                      className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3 rounded-xl transition-colors border border-white/20"
                    >
                      <Download className="w-5 h-5" />
                      பதிவிறக்கம்
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Past Issues Archive */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-red-600 rounded-full" />
            <h2 className="text-2xl font-black text-slate-900">இதழ் காப்பகம்</h2>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-24">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-slate-500 font-medium">இதழ்கள் ஏற்றப்படுகிறது...</p>
              </div>
            </div>
          ) : newsletters.length === 0 ? (
            <div className="text-center py-24 bg-white rounded-2xl border border-slate-100">
              <div className="w-20 h-20 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Newspaper className="w-10 h-10 text-amber-500" />
              </div>
              <h3 className="text-xl font-black text-slate-700 mb-2">இதழ்கள் இல்லை</h3>
              <p className="text-slate-400">விரைவில் மாத இதழ்கள் வெளியிடப்படும்.</p>
            </div>
          ) : (
            <>
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {/* Year tabs */}
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedYear(null)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                      !selectedYear
                        ? "bg-slate-900 text-white shadow-md"
                        : "bg-white text-slate-600 border border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    அனைத்தும்
                  </button>
                  {years.map(y => (
                    <button
                      key={y}
                      onClick={() => setSelectedYear(y)}
                      className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                        selectedYear === y
                          ? "bg-amber-500 text-white shadow-md shadow-amber-500/30"
                          : "bg-white text-slate-600 border border-slate-200 hover:border-amber-300"
                      }`}
                    >
                      {y}
                    </button>
                  ))}
                </div>

                {/* Search */}
                <div className="relative flex-1 min-w-48 max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="இதழ் தேட..."
                    className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  {search && (
                    <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                      <X className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600" />
                    </button>
                  )}
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
                  <p className="text-slate-400 font-medium">இதழ்கள் கிடைக்கவில்லை.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  <AnimatePresence>
                    {filtered.map((n, idx) => (
                      <motion.div
                        key={n.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ delay: idx * 0.05 }}
                        className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group"
                      >
                        {/* Cover */}
                        <div className="h-52 relative overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50">
                          {n.cover_image_path ? (
                            <img
                              src={getAssetUrl(n.cover_image_path)}
                              alt={n.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center">
                                <FileText className="w-8 h-8 text-amber-500" />
                              </div>
                              <div className="text-center">
                                <div className="text-amber-700 font-black text-xl">{MONTHS_TAMIL[n.month - 1]}</div>
                                <div className="text-amber-500 text-sm font-bold">{n.year}</div>
                              </div>
                            </div>
                          )}
                          {/* Month badge */}
                          <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg shadow-md">
                            {MONTHS_TAMIL[n.month - 1]}
                          </div>
                          {/* Hover overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-3">
                            <a
                              href={getAssetUrl(n.pdf_path)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 bg-amber-500 text-white text-xs font-bold px-3 py-2 rounded-lg"
                              onClick={e => e.stopPropagation()}
                            >
                              <Eye className="w-3.5 h-3.5" />
                              படிக்க
                            </a>
                            <a
                              href={getAssetUrl(n.pdf_path)}
                              download
                              className="flex items-center gap-1.5 bg-white text-slate-900 text-xs font-bold px-3 py-2 rounded-lg"
                              onClick={e => e.stopPropagation()}
                            >
                              <Download className="w-3.5 h-3.5" />
                              பதிவிறக்கம்
                            </a>
                          </div>
                        </div>

                        {/* Info */}
                        <div className="p-4">
                          <h3 className="font-bold text-slate-800 text-sm leading-snug mb-1 line-clamp-2">{n.title}</h3>
                          {n.description && (
                            <p className="text-xs text-slate-400 line-clamp-2 mb-2">{n.description}</p>
                          )}
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                            <Calendar className="w-3.5 h-3.5" />
                            {MONTHS_EN[n.month - 1]} {n.year}
                          </div>
                        </div>

                        <div className="px-4 pb-4">
                          <a
                            href={getAssetUrl(n.pdf_path)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center justify-center gap-2 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-700 text-sm font-bold rounded-xl transition-colors"
                          >
                            <BookOpen className="w-4 h-4" />
                            இதழை படிக்க
                            <ChevronRight className="w-4 h-4" />
                          </a>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-gradient-to-r from-amber-500 to-red-600 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-black text-white mb-2">எங்கள் இயக்கத்தில் சேருங்கள்</h3>
              <p className="text-white/80">தமிழ் வளர்ச்சிக்காக உழைக்கும் மக்கள் இயக்கத்தில் இணைந்து கொள்ளுங்கள்.</p>
            </div>
            <button
              onClick={() => setSelectedPortal(PORTALS.MAKKAL_IYAKKAM)}
              className="flex-shrink-0 flex items-center gap-2 bg-white text-slate-900 font-black px-7 py-3.5 rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              இணைய <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
