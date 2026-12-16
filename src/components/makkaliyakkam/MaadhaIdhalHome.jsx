import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BookOpen, Newspaper, ArrowRight, Calendar, Eye, Download, FileText, Users, Star } from "lucide-react";
import { API_BASE } from "../../utils/api";
import { useNavigate } from "react-router-dom";

const MONTHS_TAMIL = [
  "ஜனவரி", "பிப்ரவரி", "மார்ச்", "ஏப்ரல்", "மே", "ஜூன்",
  "ஜூலை", "ஆகஸ்ட்", "செப்டம்பர்", "அக்டோபர்", "நவம்பர்", "டிசம்பர்"
];

function getAssetUrl(path) {
  if (!path) return null;
  if (path.startsWith("http") || path.startsWith("data:")) return path;
  return `http://localhost:8000${path.startsWith("/") ? "" : "/"}${path}`;
}

export default function MaadhaIdhalHome() {
  const [newsletters, setNewsletters] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/newsletters`);
        const data = await res.json();
        setNewsletters(Array.isArray(data) ? data : []);
      } catch {
        setNewsletters([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const sorted = [...newsletters].sort((a, b) => new Date(b.publish_date) - new Date(a.publish_date));
  const latest = sorted[0] || null;
  const recent = sorted.slice(1, 4);

  const stats = [
    { icon: <Newspaper className="w-6 h-6" />, value: newsletters.length + "+", label: "இதழ்கள்", color: "from-amber-500 to-orange-500" },
    { icon: <Users className="w-6 h-6" />, value: "500+", label: "வாசகர்கள்", color: "from-red-500 to-rose-600" },
    { icon: <Star className="w-6 h-6" />, value: "2020", label: "தொடக்க ஆண்டு", color: "from-purple-500 to-violet-600" },
    { icon: <BookOpen className="w-6 h-6" />, value: "மாதாந்திர", label: "வெளியீடு", color: "from-teal-500 to-cyan-600" },
  ];

  return (
    <div className="font-sans overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-screen bg-gradient-to-br from-slate-950 via-red-950 to-amber-950 flex items-center overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/8 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-red-600/8 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: `repeating-linear-gradient(0deg, #f59e0b 0px, #f59e0b 1px, transparent 1px, transparent 60px),
                              repeating-linear-gradient(90deg, #f59e0b 0px, #f59e0b 1px, transparent 1px, transparent 60px)`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 py-32 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
            >
              <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/25 rounded-full px-5 py-2 mb-8">
                <Newspaper className="w-4 h-4 text-amber-400" />
                <span className="text-amber-300 text-sm font-semibold tracking-wider uppercase">மாதாந்திர இதழ்</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-[1.1]">
                மாத<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">இதழ்</span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed mb-4 max-w-lg">
                தமிழ் அந்தாதி மக்கள் இயக்கத்தின் மாதாந்திர செய்திமடல் — தமிழ் கலாச்சாரம், இலக்கியம், சமூக செய்திகள்.
              </p>
              <p className="text-slate-400 mb-10 max-w-lg">
                ஒவ்வொரு மாதமும் எங்கள் செயல்பாடுகள், சிறப்புக் கட்டுரைகள் மற்றும் அறிவிப்புகளுடன் வெளியிடப்படுகிறது.
              </p>
              <div className="flex flex-wrap gap-4">
                <motion.button
                  onClick={() => navigate("/maadha/issues")}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold px-8 py-4 rounded-2xl shadow-2xl shadow-amber-500/30"
                >
                  <BookOpen className="w-5 h-5" />
                  இதழ்கள் காண்க
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.button
                  onClick={() => navigate("/maadha/about")}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-4 rounded-2xl transition-all"
                >
                  எங்களைப் பற்றி
                </motion.button>
              </div>
            </motion.div>

            {/* Right — Latest Issue */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              {loading ? (
                <div className="h-96 bg-white/5 rounded-3xl animate-pulse border border-white/10" />
              ) : latest ? (
                <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-3xl overflow-hidden shadow-2xl">
                  <div className="p-4 border-b border-white/10">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">சமீபத்திய இதழ்</span>
                  </div>
                  <div className="flex gap-5 p-6">
                    {/* Cover */}
                    <div className="w-32 h-44 flex-shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-amber-800 to-amber-950 border border-amber-700/30">
                      {latest.cover_image_path ? (
                        <img src={getAssetUrl(latest.cover_image_path)} alt={latest.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4">
                          <FileText className="w-10 h-10 text-amber-300" />
                          <div className="text-amber-300 font-bold text-sm text-center">{MONTHS_TAMIL[latest.month - 1]}</div>
                          <div className="text-amber-400/70 text-xs">{latest.year}</div>
                        </div>
                      )}
                    </div>
                    {/* Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="inline-block bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg mb-3">
                          {MONTHS_TAMIL[latest.month - 1]} {latest.year}
                        </div>
                        <h3 className="text-lg font-black text-white leading-tight mb-3">{latest.title}</h3>
                        {latest.description && (
                          <p className="text-slate-300 text-sm line-clamp-3">{latest.description}</p>
                        )}
                      </div>
                      <div className="flex gap-2 mt-4">
                        <a
                          href={getAssetUrl(latest.pdf_path)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-900 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" /> படிக்க
                        </a>
                        <a
                          href={getAssetUrl(latest.pdf_path)}
                          download
                          className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors border border-white/20"
                        >
                          <Download className="w-3.5 h-3.5" /> பதிவிறக்கம்
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-80 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center">
                  <div className="text-center">
                    <Newspaper className="w-16 h-16 text-amber-500/40 mx-auto mb-4" />
                    <p className="text-slate-400">விரைவில் வெளியிடப்படும்</p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${s.color} rounded-2xl flex items-center justify-center text-white mx-auto mb-3 shadow-lg`}>
                  {s.icon}
                </div>
                <div className="text-3xl font-black text-slate-900">{s.value}</div>
                <div className="text-slate-500 text-sm mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Magazine */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 rounded-full px-4 py-1.5 mb-6 text-sm font-bold">
                <BookOpen className="w-4 h-4" /> எங்களைப் பற்றி
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-6 leading-tight">
                தமிழ் கலாச்சாரத்தை <span className="text-amber-600">பாதுகாக்கிறோம்</span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-5">
                தமிழ் அந்தாதி மாத இதழ் என்பது தமிழ் மக்களின் கலாச்சாரம், வரலாறு, இலக்கியம் மற்றும் சமூக நலன்களை முன்னிலைப்படுத்தும் மாதாந்திர வெளியீடு.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                ஒவ்வொரு மாதமும் சிறப்புக் கட்டுரைகள், கவிதைகள், சமூக செய்திகள், மற்றும் இயக்க நடவடிக்கைகளை கொண்ட இந்த இதழ் தமிழர்களை ஒன்றிணைக்கும் பாலமாக விளங்குகிறது.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => navigate("/maadha/contact")}
                  className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold px-6 py-3 rounded-xl transition-colors shadow-lg"
                >
                  தொடர்பு கொள்ள <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigate("/maadha/issues")}
                  className="flex items-center gap-2 border-2 border-amber-600 text-amber-600 hover:bg-amber-50 font-bold px-6 py-3 rounded-xl transition-colors"
                >
                  இதழ்கள் பார்க்க
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { title: "தமிழ் கலாச்சாரம்", desc: "நம் பண்பாட்டை போற்றும் கட்டுரைகள்", icon: "🏛️" },
                { title: "இலக்கியம்", desc: "கவிதைகள், சிறுகதைகள், கட்டுரைகள்", icon: "📖" },
                { title: "சமூக நலன்", desc: "மக்கள் நலன் சார்ந்த செய்திகள்", icon: "🤝" },
                { title: "இயக்க செய்திகள்", desc: "எங்கள் செயல்பாடுகளின் புதுப்பிப்புகள்", icon: "📢" },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-black text-slate-800 mb-1">{item.title}</h3>
                  <p className="text-slate-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Recent Issues Preview */}
      {recent.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-1 h-8 bg-amber-500 rounded-full" />
                  <h2 className="text-3xl font-black text-slate-900">சமீபத்திய இதழ்கள்</h2>
                </div>
                <p className="text-slate-500 ml-4">கடந்த சில மாத இதழ்கள்</p>
              </div>
              <button
                onClick={() => navigate("/maadha/issues")}
                className="flex items-center gap-2 text-amber-600 font-bold hover:text-amber-700 transition-colors"
              >
                அனைத்தும் காண்க <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {recent.map((n, i) => (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group"
                >
                  <div className="h-48 relative overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50">
                    {n.cover_image_path ? (
                      <img src={getAssetUrl(n.cover_image_path)} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                        <FileText className="w-10 h-10 text-amber-400" />
                        <div className="text-amber-700 font-black text-lg">{MONTHS_TAMIL[n.month - 1]}</div>
                        <div className="text-amber-500 text-sm">{n.year}</div>
                      </div>
                    )}
                    <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                      {MONTHS_TAMIL[n.month - 1]} {n.year}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-black text-slate-800 mb-2 line-clamp-2">{n.title}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-4">
                      <Calendar className="w-3.5 h-3.5" />
                      {n.publish_date}
                    </div>
                    <a
                      href={getAssetUrl(n.pdf_path)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-700 text-sm font-bold rounded-xl transition-colors"
                    >
                      <Eye className="w-4 h-4" /> படிக்க
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-amber-600 to-red-700">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black text-white mb-4">தொடர்பு கொள்ளுங்கள்</h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              கட்டுரை பங்களிப்பு, ஆலோசனைகள் அல்லது ஏதேனும் கேள்விகள் இருந்தால் எங்களை தொடர்பு கொள்ளுங்கள்.
            </p>
            <motion.button
              onClick={() => navigate("/maadha/contact")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-white text-red-700 font-black px-10 py-4 rounded-2xl shadow-2xl text-lg"
            >
              இப்போதே தொடர்பு கொள்ள <ArrowRight className="w-6 h-6" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
