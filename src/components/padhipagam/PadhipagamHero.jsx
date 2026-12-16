import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { BookOpen, ShoppingCart, Feather, Sparkles, MoveRight, Award } from "lucide-react";

export default function PadhipagamHero() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F0FDF4] via-[#f9fafb] to-[#dcfce7]">

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="padPattern" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M0 25L25 0H15L0 15M50 25L25 50H35L50 35M25 0L25 10M25 50L25 40" stroke="#166534" strokeWidth="1" fill="none"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#padPattern)" />
        </svg>
      </div>

      {/* Decorative blurs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-green-200/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-80 h-80 bg-emerald-100/60 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 flex flex-col lg:flex-row items-center gap-16 w-full">

        {/* LEFT — Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full mb-8 bg-white border border-green-200 shadow-sm"
          >
            <Feather className="w-4 h-4 text-green-700" />
            <span className="text-green-800 text-[10px] font-black tracking-[0.2em] uppercase">
              தமிழ் அந்தாதி பதிப்பகம்
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="text-slate-900 font-black leading-[1.1] mb-8 text-5xl md:text-7xl"
          >
            தமிழ்{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-500">நூல்கள்</span>
              <div className="absolute bottom-2 left-0 w-full h-4 bg-green-200/50 -z-10 -rotate-2"></div>
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="relative bg-white p-6 rounded-3xl shadow-xl shadow-green-900/5 border border-slate-100 mb-10 w-full max-w-lg"
          >
            <Sparkles className="absolute -top-3 -left-3 w-8 h-8 text-green-400 bg-white rounded-full p-1 border border-green-100" />
            <p className="text-slate-700 text-lg italic font-medium leading-relaxed mb-3">
              "நூல்கள் இல்லாத வீடு ஆன்மா இல்லாத உடல் போலும்"
            </p>
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-green-300" />
              <span className="text-green-800 font-bold text-xs uppercase tracking-widest">— ஒரு தமிழ் மேற்கோள்</span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="text-slate-500 text-base md:text-lg leading-relaxed mb-10 max-w-lg"
          >
            தமிழ் இலக்கியத்தின் சிறந்த படைப்புகளை உங்கள் வீட்டிற்கே கொண்டு சேர்க்கிறோம். 
            கவிதை, சிறுகதை, நாவல், கட்டுரை — அனைத்தும் இங்கே கிடைக்கும்.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => navigate("/padhipagam/books")}
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-sm text-white bg-green-700 hover:bg-green-800 transition-colors shadow-lg shadow-green-900/20"
            >
              <BookOpen className="w-4 h-4" />
              <span>நூல்களை காண்க</span>
              <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigate("/padhipagam/cart")}
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-sm text-slate-700 bg-white border-2 border-slate-200 hover:border-green-400 hover:bg-green-50 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              உங்கள் கார்ட்
            </button>
          </motion.div>
        </motion.div>

        {/* RIGHT — Stats Card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-1 flex items-center justify-center lg:justify-end w-full"
        >
          <div className="relative w-full max-w-md bg-white rounded-[40px] p-10 border border-slate-100 shadow-2xl shadow-green-900/5">
            <div className="absolute top-0 right-10 -translate-y-1/2">
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-600/30 rotate-12">
                <BookOpen className="w-8 h-8 text-white -rotate-12" />
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-slate-900 font-black text-2xl mb-4">பதிப்பகம் சிறப்புகள்</h3>
              <p className="text-slate-500 text-base leading-relaxed mb-10">
                தமிழ் மொழியின் செழிப்பை பகிர்ந்துகொள்ளும் எங்கள் நூல் தொகுப்பு.
              </p>

              <div className="space-y-6">
                {[
                  { icon: <BookOpen />, num: "500+", label: "நூல்கள்" },
                  { icon: <Award />, num: "50+", label: "பரிசு பெற்ற நூல்கள்" },
                  { icon: <Sparkles />, num: "100%", label: "தமிழ் மொழி" },
                ].map((s, idx) => (
                  <div key={idx} className="flex items-center gap-5 p-4 rounded-2xl bg-slate-50 hover:bg-green-50 transition-colors border border-transparent hover:border-green-100">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-green-600 border border-slate-100">
                      {s.icon}
                    </div>
                    <div>
                      <p className="text-slate-900 font-black text-xl leading-none mb-1">{s.num}</p>
                      <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">{s.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
