import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { BookOpen, Sparkles, MoveRight, Feather, GraduationCap } from "lucide-react";

export default function IlakkiyaHero() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#fdfaf5]">
      
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="heroPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="#92400e" strokeWidth="1" fill="none"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#heroPattern)" />
        </svg>
      </div>

      {/* Decorative Blurs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-20 w-72 h-72 bg-amber-100/50 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 flex flex-col lg:flex-row items-center gap-16 w-full">

        {/* LEFT — Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          {/* Sub-badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full mb-8 bg-white border border-amber-200 shadow-sm"
          >
            <Feather className="w-4 h-4 text-amber-600" />
            <span className="text-amber-800 text-[10px] font-black tracking-[0.2em] uppercase">
              தமிழ் அந்தாதி இலக்கிய அமைப்பு
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="text-slate-900 font-black leading-[1.1] mb-8 text-5xl md:text-7xl"
          >
            இலக்கிய{" "}
            <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-amber-500">அமைப்பு</span>
                <div className="absolute bottom-2 left-0 w-full h-4 bg-amber-200/50 -z-10 -rotate-2"></div>
            </span>
          </motion.h1>

          {/* Tamil quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="relative bg-white p-6 rounded-3xl shadow-xl shadow-amber-900/5 border border-slate-100 mb-10 w-full max-w-lg"
          >
            <Sparkles className="absolute -top-3 -left-3 w-8 h-8 text-amber-400 bg-white rounded-full p-1 border border-amber-100" />
            <p className="text-slate-700 text-lg italic font-medium leading-relaxed mb-3">
              "கற்றது கைமண் அளவு; கல்லாதது உலகளவு"
            </p>
            <div className="flex items-center gap-3">
                <div className="h-px w-8 bg-amber-300" />
                <span className="text-amber-800 font-bold text-xs uppercase tracking-widest">— திருவள்ளுவர்</span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="text-slate-500 text-base md:text-lg leading-relaxed mb-10 max-w-lg"
          >
            தமிழ் இலக்கியத்தை பாதுகாத்து வளர்த்திட உறுதிபூண்ட ஒரு பேரியக்கம். 
            புலவர்களை ஊக்குவித்து, படைப்புகளை உலகெங்கும் கொண்டு சேர்ப்பதே நல் நோக்கம்.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => navigate("/ilakkiya/membership")}
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-sm text-white bg-slate-900 hover:bg-amber-700 transition-colors shadow-lg shadow-slate-900/20"
            >
              <span>உறுப்பினர் ஆகுங்கள்</span>
              <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigate("/ilakkiya/programs")}
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-sm text-slate-700 bg-white border-2 border-slate-200 hover:border-amber-400 hover:bg-amber-50 transition-colors"
            >
              நிகழ்ச்சிகள் காண்க
            </button>
          </motion.div>
        </motion.div>

        {/* RIGHT — Decorative Stats Card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-1 flex items-center justify-center lg:justify-end w-full"
        >
          <div className="relative w-full max-w-md bg-white rounded-[40px] p-10 border border-slate-100 shadow-2xl shadow-amber-900/5">
            {/* Top decorative element */}
            <div className="absolute top-0 right-10 -translate-y-1/2">
                <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30 rotate-12">
                    <BookOpen className="w-8 h-8 text-white -rotate-12" />
                </div>
            </div>

            <div className="mt-4">
                <h3 className="text-slate-900 font-black text-2xl mb-4">
                படைப்பாற்றல் மேடை
                </h3>
                <p className="text-slate-500 text-base leading-relaxed mb-10">
                கவிதை, சிறுகதை, கட்டுரை — உங்களின் உயரிய படைப்புகளுக்கு உலகத்தரம் வாய்ந்த அங்கீகாரம்.
                </p>

                {/* Stats Grid */}
                <div className="space-y-6">
                {[
                    { icon: <GraduationCap />, num: "500+", label: "படைப்பாளர்கள்" },
                    { icon: <BookOpen />, num: "1200+", label: "வெளியீடுகள்" },
                    { icon: <Sparkles />, num: "50+", label: "நிகழ்வுகள்" },
                ].map((s, idx) => (
                    <div key={idx} className="flex items-center gap-5 p-4 rounded-2xl bg-slate-50 hover:bg-amber-50 transition-colors border border-transparent hover:border-amber-100">
                        <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-amber-600 border border-slate-100">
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
