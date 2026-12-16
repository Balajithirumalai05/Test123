import React from "react";
import { motion } from "framer-motion";
import {
  Newspaper, BookOpen, Star, Users, Calendar, ArrowRight,
  Target, Heart, Award, Globe
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6 } }),
};

export default function MaadhaIdhalAbout() {
  const navigate = useNavigate();

  const milestones = [
    { year: "2020", title: "தொடக்கம்", desc: "தமிழ் அந்தாதி மாத இதழ் முதல் இதழ் வெளியிடப்பட்டது." },
    { year: "2021", title: "விரிவாக்கம்", desc: "டிஜிட்டல் வெளியீடு தொடங்கப்பட்டு வாசகர் வட்டம் விரிவடைந்தது." },
    { year: "2022", title: "தேசிய அளவு", desc: "இந்தியா முழுவதும் சந்தாதாரர்களுடன் தேசிய இதழாக உயர்ந்தது." },
    { year: "2024", desc: "சர்வதேச தமிழர்களையும் சென்றடைந்து உலக அளவில் வாசிக்கப்படுகிறது.", title: "உலகளாவிய வளர்ச்சி" },
  ];

  const values = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "தமிழ் இலக்கியம்",
      desc: "கவிதைகள், சிறுகதைகள், நாடகங்கள் — தமிழ் இலக்கியத்தின் அனைத்து நிலைகளும் இங்கே இடம்பெறுகின்றன.",
      color: "from-amber-500 to-orange-500",
      bg: "bg-amber-50",
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "கலாச்சார பாதுகாப்பு",
      desc: "தமிழ் மரபு, பண்பாடு, வரலாற்று சிறப்புகளை ஆவணப்படுத்தி வருங்கால சந்ததியினருக்கு கொண்டு செல்கிறோம்.",
      color: "from-red-500 to-rose-600",
      bg: "bg-red-50",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "சமூக ஈடுபாடு",
      desc: "மக்கள் இயக்கத்தின் செயல்பாடுகள், நலத்திட்டங்கள், சாதனையாளர்களின் கதைகள் — அனைத்தும் ஒரே இடத்தில்.",
      color: "from-purple-500 to-violet-600",
      bg: "bg-purple-50",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "உள்ளடக்க தரம்",
      desc: "ஆசிரியர் குழு தேர்ந்தெடுத்த தரமான கட்டுரைகள், புகைப்படங்கள் மற்றும் தகவல்களுடன் வெளியிடப்படுகிறது.",
      color: "from-teal-500 to-cyan-600",
      bg: "bg-teal-50",
    },
  ];

  const stats = [
    { value: "50+", label: "இதழ்கள்", icon: <Newspaper className="w-5 h-5" /> },
    { value: "500+", label: "வாசகர்கள்", icon: <Users className="w-5 h-5" /> },
    { value: "12", label: "மாவட்டங்கள்", icon: <Globe className="w-5 h-5" /> },
    { value: "2020", label: "தொடக்க ஆண்டு", icon: <Calendar className="w-5 h-5" /> },
  ];

  return (
    <div className="font-sans overflow-x-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-950 via-amber-950 to-red-950 pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-amber-500/8 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-600/8 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
          <div className="absolute inset-0 opacity-[0.025]" style={{
            backgroundImage: `repeating-linear-gradient(0deg, #f59e0b 0px, #f59e0b 1px, transparent 1px, transparent 60px),
                              repeating-linear-gradient(90deg, #f59e0b 0px, #f59e0b 1px, transparent 1px, transparent 60px)`,
          }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div initial="hidden" animate="show" variants={fadeUp}>
              <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/25 rounded-full px-5 py-2 mb-7">
                <Star className="w-4 h-4 text-amber-400" />
                <span className="text-amber-300 text-sm font-semibold tracking-widest uppercase">எங்களைப் பற்றி</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-[1.1]">
                தமிழ் <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">மாத இதழ்</span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed mb-5">
                தமிழ் அந்தாதி மாத இதழ் — தமிழ் கலாச்சாரம், இலக்கியம், சமூக நலன் சார்ந்த செய்திகளை ஒவ்வொரு மாதமும் உங்களிடம் கொண்டு வருகிறோம்.
              </p>
              <p className="text-slate-400 leading-relaxed mb-10">
                2020-ல் தொடங்கி இன்று வரை இடைவிடாமல் வெளியிடப்பட்டு வரும் இந்த இதழ் தமிழ் மக்களின் குரலாக விளங்குகிறது.
              </p>
              <div className="flex gap-4 flex-wrap">
                <motion.button
                  onClick={() => navigate("/maadha/issues")}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold px-8 py-4 rounded-2xl shadow-2xl shadow-amber-500/30"
                >
                  <BookOpen className="w-5 h-5" /> இதழ்கள் படிக்க
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.button
                  onClick={() => navigate("/maadha/contact")}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-4 rounded-2xl transition-all"
                >
                  தொடர்பு கொள்ள
                </motion.button>
              </div>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-5"
            >
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 text-center hover:bg-white/15 transition-all"
                >
                  <div className="w-11 h-11 bg-amber-500/20 border border-amber-500/30 rounded-xl flex items-center justify-center text-amber-400 mx-auto mb-3">
                    {s.icon}
                  </div>
                  <div className="text-3xl font-black text-white mb-1">{s.value}</div>
                  <div className="text-slate-400 text-sm">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 rounded-full px-5 py-2 mb-5 font-bold text-sm">
              <Target className="w-4 h-4" /> எங்கள் நோக்கம்
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-4">
              ஏன் இந்த இதழ் <span className="text-amber-600">முக்கியமானது?</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto leading-relaxed">
              தமிழ் மொழியின் வளர்ச்சிக்காகவும், கலாச்சாரத்தின் பாதுகாப்பிற்காகவும் உழைக்கும் ஒரு செய்திமடல்.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className={`${v.bg} rounded-3xl p-7 border border-slate-100 hover:shadow-lg transition-shadow duration-300`}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${v.color} rounded-xl flex items-center justify-center text-white mb-5 shadow-lg`}>
                  {v.icon}
                </div>
                <h3 className="text-lg font-black text-slate-900 mb-3">{v.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Editorial */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 rounded-full px-4 py-1.5 mb-6 text-sm font-bold">
                <Award className="w-4 h-4" /> ஆசிரியர் குழு
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-6 leading-tight">
                அர்ப்பணிப்புடன் <span className="text-red-600">உழைக்கும் குழு</span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-5">
                தமிழ் அந்தாதி மாத இதழ் ஒரு அர்ப்பணிப்பான ஆசிரியர் குழுவால் தயாரிக்கப்படுகிறது. ஒவ்வொரு கட்டுரையும், செய்தியும் கவனமாக ஆய்வு செய்யப்பட்டு வாசகர்களுக்கு வழங்கப்படுகிறது.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                தமிழ் இலக்கியவாதிகள், சமூக செயல்பாட்டாளர்கள், பத்திரிகையாளர்கள் என பலதரப்பட்ட அனுபவமிக்கவர்கள் இந்த இதழின் வளர்ச்சிக்கு பங்களிக்கின்றனர்.
              </p>

              <div className="space-y-4">
                {[
                  { label: "மொழி", value: "தமிழ் (தூய தமிழில்)" },
                  { label: "வெளியீட்டு அளவு", value: "மாதாந்திர (Monthly)" },
                  { label: "வடிவம்", value: "PDF இதழ் + அச்சு நகல்" },
                  { label: "பகுதிகள்", value: "கலாச்சாரம், இலக்கியம், செய்திகள், கவிதை" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900">{item.label}:</span>{" "}
                      <span className="text-slate-600">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-black text-slate-900 mb-8">எங்கள் பயணம்</h3>
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-lg flex-shrink-0">
                      {m.year}
                    </div>
                    {i < milestones.length - 1 && (
                      <div className="w-0.5 h-full bg-amber-200 my-2" />
                    )}
                  </div>
                  <div className="pb-6">
                    <h4 className="font-black text-slate-900 mb-1">{m.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-amber-600 to-red-700">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-black text-white mb-4">இதழ்களை படியுங்கள்</h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              கடந்த அனைத்து இதழ்களும் இலவசமாக கிடைக்கின்றன. இப்போதே படிக்கத் தொடங்குங்கள்!
            </p>
            <motion.button
              onClick={() => navigate("/maadha/issues")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-white text-red-700 font-black px-10 py-4 rounded-2xl shadow-2xl text-lg"
            >
              <Newspaper className="w-6 h-6" /> இதழ்கள் காண்க <ArrowRight className="w-6 h-6" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
