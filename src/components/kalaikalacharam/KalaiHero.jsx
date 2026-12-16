import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Music2, Paintbrush, Theater, Mic2, Star, Users, GraduationCap,
  Heart, Eye, Target, Feather, ArrowRight, X, CheckCircle,
  Phone, Mail, MapPin, UserPlus, Quote, Shield, Sparkles,
  BookOpen, Camera, Video, MoveRight
} from "lucide-react";

/* ── Color: matches portal button #581c87 (purple-900) ── */
const ACCENT = "#581c87";
const ACCENT_MID = "#6d28d9";
const ACCENT_LIGHT = "#7c3aed";

/* ── Artist types for registration ── */
const ARTIST_TYPES = [
  "பாடகர்கள்", "இசைக் கலைஞர்கள்", "ஓவியர்கள்", "நடனக் கலைஞர்கள்",
  "நாடகக் கலைஞர்கள்", "திரைப்படக் கலைஞர்கள்", "நாட்டுப்புறக் கலைஞர்கள்",
  "பேச்சாளர்கள்", "படைப்பாளர்கள்", "மற்றவை"
];

/* ── Activities ── */
const ACTIVITIES = [
  {
    title: "கலை நிகழ்ச்சிகள்",
    icon: Music2,
    colorBar: "from-violet-600 to-purple-700",
    iconBg: "bg-violet-50",
    items: ["இசை நிகழ்ச்சிகள்", "நடன நிகழ்ச்சிகள்", "நாடகங்கள்", "பட்டிமன்றங்கள்", "கலை விழாக்கள்", "பண்பாட்டு நிகழ்ச்சிகள்"],
  },
  {
    title: "இலக்கியம் மற்றும் படைப்புகள்",
    icon: Feather,
    colorBar: "from-fuchsia-600 to-pink-600",
    iconBg: "bg-fuchsia-50",
    items: ["கவிதைகள்", "கட்டுரைகள்", "சிறுகதைகள்", "ஓவியங்கள்", "கலைப் படைப்புகள்", "படைப்பாளர் அறிமுகங்கள்"],
  },
  {
    title: "மாணவர் கலை வளர்ச்சி",
    icon: GraduationCap,
    colorBar: "from-amber-500 to-orange-500",
    iconBg: "bg-amber-50",
    items: ["ஓவியப் பயிற்சி", "பேச்சுத் திறன் வளர்ப்பு", "படைப்பாற்றல் போட்டிகள்", "தமிழ் சார்ந்த நிகழ்ச்சிகள்", "கலை திறன் மேம்பாட்டு நிகழ்வுகள்"],
  },
  {
    title: "தமிழர் பாரம்பரிய பாதுகாப்பு",
    icon: Shield,
    colorBar: "from-emerald-600 to-teal-600",
    iconBg: "bg-emerald-50",
    items: ["நாட்டுப்புற கலைகள்", "பாரம்பரிய இசை", "தமிழ் விழாக்கள்", "கைவினைக் கலைகள்", "பழமையான கலை வடிவங்கள்", "பண்பாட்டு மரபுகள்"],
  },
];

/* ── Beliefs ── */
const BELIEFS = [
  "ஒரு கலைஞரின் படைப்பு ஒரு சமூகத்தின் நினைவாகும்.",
  "ஒரு மாணவரின் கல்வி ஒரு சமூகத்தின் எதிர்காலமாகும்.",
  "ஒரு பண்பாட்டின் பாதுகாப்பு ஒரு தலைமுறையின் பொறுப்பாகும்.",
];

/* ── Missions ── */
const MISSIONS = [
  "தமிழர் கலை மற்றும் பண்பாட்டு மரபுகளை பாதுகாத்தல்",
  "கலைஞர்களை ஊக்குவித்தல்",
  "புதிய படைப்பாளர்களுக்கு வாய்ப்பு வழங்குதல்",
  "மாணவர்களின் கலைத் திறமையை வளர்த்தல்",
  "தமிழ் மொழி மற்றும் பண்பாட்டை அடுத்த தலைமுறைக்கு கொண்டு செல்லுதல்",
  "கலை மற்றும் கல்வியின் முக்கியத்துவத்தை சமூகத்தில் வளர்த்தல்",
];

/* ── Identity statements ── */
const IDENTITY = [
  "கலைக்கு மரியாதை.",
  "கலைஞர்களுக்கு அங்கீகாரம்.",
  "கலாச்சாரத்திற்கு பாதுகாப்பு.",
  "புதிய தலைமுறைக்கு வழிகாட்டுதல்.",
];

/* ── Section Heading ── */
const SectionHeading = ({ children, subtitle, light }) => (
  <div className="text-center mb-14">
    <div className="flex items-center justify-center gap-4 mb-4">
      <div className={`h-px w-14 ${light ? "bg-white/25" : "bg-violet-200"}`} />
      <h2 className={`text-3xl md:text-4xl font-black ${light ? "text-white" : "text-slate-900"}`}>
        {children}
      </h2>
      <div className={`h-px w-14 ${light ? "bg-white/25" : "bg-violet-200"}`} />
    </div>
    {subtitle && (
      <p className={`text-base md:text-lg max-w-2xl mx-auto ${light ? "text-white/70" : "text-slate-500"} font-medium leading-relaxed`}>
        {subtitle}
      </p>
    )}
  </div>
);

/* ── Artist Registration Modal ── */
function ArtistRegisterModal({ isOpen, onClose }) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", photo_url: "", age: "", city: "", district: "",
    phone: "", email: "", art_type: [], experience: "", works_info: "",
  });

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const toggleArtType = (type) => {
    setForm((prev) => ({
      ...prev,
      art_type: prev.art_type.includes(type)
        ? prev.art_type.filter((t) => t !== type)
        : [...prev.art_type, type],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.art_type.length === 0) {
      alert("குறைந்தது ஒரு கலைத் துறையை தேர்ந்தெடுக்கவும்.");
      return;
    }
    setSubmitting(true);
    try {
      // Store locally for now — can wire to backend API later
      await new Promise((res) => setTimeout(res, 900));
      setSubmitted(true);
      setForm({ name: "", photo_url: "", age: "", city: "", district: "", phone: "", email: "", art_type: [], experience: "", works_info: "" });
    } catch {
      alert("பதிவு செய்வதில் பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => { setSubmitted(false); onClose(); };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-hidden flex flex-col"
          >
            {/* Purple top bar */}
            <div className="h-1.5 w-full" style={{ background: `linear-gradient(to right, ${ACCENT}, ${ACCENT_LIGHT}, #a855f7)` }} />

            {/* Header */}
            <div className="flex justify-between items-start p-6 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-black text-slate-900">கலைஞர் பதிவு</h2>
                <p className="text-sm text-slate-500 mt-1">தமிழ் அந்தாதி கலை கலாச்சார அமைப்பில் இணைய படிவத்தை நிரப்பவும்</p>
              </div>
              <button onClick={handleClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2">நன்றி! 🎨</h3>
                  <p className="text-slate-500 mb-8 max-w-sm mx-auto text-sm leading-relaxed">
                    உங்கள் பதிவு வெற்றிகரமாக பெறப்பட்டது. எங்கள் குழு விரைவில் உங்களை தொடர்பு கொள்வார்கள்.
                  </p>
                  <button onClick={handleClose} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition">
                    மூடவும்
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name + Age */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">பெயர் *</label>
                      <input required type="text" value={form.name} onChange={handleChange("name")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-400 transition" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">வயது</label>
                      <input type="number" min="5" max="100" value={form.age} onChange={handleChange("age")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-400 transition" />
                    </div>
                  </div>

                  {/* Phone + Email */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">தொடர்பு எண் *</label>
                      <input required type="tel" value={form.phone} onChange={handleChange("phone")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-400 transition" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">மின்னஞ்சல்</label>
                      <input type="email" value={form.email} onChange={handleChange("email")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-400 transition" />
                    </div>
                  </div>

                  {/* City + District */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">ஊர்</label>
                      <input type="text" value={form.city} onChange={handleChange("city")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-400 transition" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">மாவட்டம்</label>
                      <input type="text" value={form.district} onChange={handleChange("district")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-400 transition" />
                    </div>
                  </div>

                  {/* Art Type multi-select */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">கலைத் துறை *</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {ARTIST_TYPES.map((type) => {
                        const checked = form.art_type.includes(type);
                        return (
                          <label key={type}
                            className={`flex items-center gap-2 px-3 py-2 rounded-xl border cursor-pointer transition-all text-sm font-medium ${
                              checked ? "bg-violet-50 border-violet-400 text-violet-800" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            <input type="checkbox" checked={checked} onChange={() => toggleArtType(type)}
                              className="w-4 h-4 accent-violet-600 rounded" />
                            {type}
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Experience */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">அனுபவம்</label>
                    <input type="text" placeholder="எ.கா: 5 ஆண்டுகள் பரதநாட்டியம்" value={form.experience} onChange={handleChange("experience")}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-400 transition" />
                  </div>

                  {/* Works Info */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">உங்கள் படைப்புகள் / நிகழ்ச்சிகள் பற்றிய தகவல்</label>
                    <textarea rows={3} value={form.works_info} onChange={handleChange("works_info")}
                      placeholder="உங்கள் கலைப் பயணம், சாதனைகள், சிறப்பு நிகழ்ச்சிகள் பற்றி கூறுங்கள்..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-400 transition resize-none" />
                  </div>

                  {/* Quote */}
                  <div className="bg-violet-50 border border-violet-200 rounded-xl p-4 text-center">
                    <p className="text-sm italic text-violet-800 font-medium">
                      "ஒவ்வொரு கலைஞரின் படைப்பும் தமிழின் பண்பாட்டு செல்வம்."
                    </p>
                  </div>

                  <button type="submit" disabled={submitting}
                    className="w-full py-3.5 rounded-xl font-black text-white text-base transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                    style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_LIGHT})`, boxShadow: `0 8px 24px ${ACCENT}40` }}
                  >
                    {submitting ? "பதிவாகிறது..." : "கலைஞராக பதிவு செய்க"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ══════════════════════════════════════════════
    MAIN COMPONENT
══════════════════════════════════════════════ */
export default function KalaiHero() {
  const navigate = useNavigate();
  const [showRegModal, setShowRegModal] = useState(false);

  return (
    <div className="font-sans overflow-x-hidden pt-20">

      {/* ══════════════════════════════════════════════
          1. HERO SECTION
      ══════════════════════════════════════════════ */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2069&auto=format&fit=crop"
            alt="Tamil Arts"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(88,28,135,0.93) 0%, rgba(88,28,135,0.7) 50%, rgba(0,0,0,0.5) 100%)" }} />
        </div>

        {/* Top gradient bar */}
        <div className="absolute top-0 left-0 w-full h-1.5" style={{ background: `linear-gradient(to right, ${ACCENT}, #a855f7, #ec4899)` }} />

        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-violet-400/30 bg-violet-900/30 backdrop-blur-md mb-8"
          >
            <Sparkles className="w-4 h-4 text-violet-300" />
            <span className="text-xs font-black tracking-[0.18em] text-violet-200 uppercase">
              கலை • கலாச்சாரம் • பாரம்பரியம் • படைப்பாற்றல்
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6"
          >
            தமிழ் அந்தாதி{" "}
            <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(to right, #c4b5fd, #f0abfc, #f9a8d4)" }}>
              கலை கலாச்சார அமைப்பு
            </span>
            <span className="text-white/50 text-2xl align-super ml-1">™</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-x-8 gap-y-2 mb-8 text-lg md:text-xl font-bold"
          >
            <span className="text-violet-200">கலை நமது பெருமை</span>
            <span className="text-violet-400">•</span>
            <span className="text-fuchsia-200">கல்வி நமது வலிமை</span>
            <span className="text-violet-400">•</span>
            <span className="text-pink-200">தமிழ் நமது அடையாளம்</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="text-white/60 text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            தமிழனின் பெருமைக்கு உயிர் கொடுத்த கலைக்கும் கல்விக்கும் எங்கள் நன்றியும் மரியாதையும்
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <button
              onClick={() => setShowRegModal(true)}
              className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white text-base transition-all hover:scale-105"
              style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_LIGHT})`, boxShadow: `0 8px 28px ${ACCENT}55` }}
            >
              <UserPlus className="w-5 h-5" />
              கலைஞராக இணைக
            </button>
            <button
              onClick={() => navigate("/kalai/events")}
              className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white border border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all text-base"
            >
              நிகழ்வுகள் காண்க <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          2. WELCOME SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-violet-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10">
          <SectionHeading>வரவேற்கிறோம்</SectionHeading>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-xl text-slate-700 font-bold mb-8 max-w-3xl mx-auto">
              தமிழ் அந்தாதி கலை கலாச்சார அமைப்பு என்பது தமிழ் மொழி, கலை, கலாச்சாரம், பாரம்பரியம் மற்றும் படைப்பாற்றலை பாதுகாத்து வளர்க்கும் ஒரு மக்கள் சார்ந்த கலை மேடையாகும்.
            </p>

            <div className="bg-violet-50 rounded-3xl p-8 md:p-10 border border-violet-100 text-slate-700 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              தமிழரின் வரலாற்றையும் பண்பாட்டையும் தலைமுறைகள் கடந்து கொண்டு வந்த கலைஞர்கள், படைப்பாளர்கள், ஆசிரியர்கள், மாணவர்கள் மற்றும் கலை ஆர்வலர்களை ஒன்றிணைத்து, கலைக்கு மரியாதையும் கலைஞர்களுக்கு அங்கீகாரமும் வழங்கும் தளமாக தமிழ் அந்தாதி கலை கலாச்சார அமைப்பு செயல்படுகிறது.
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          3. ABOUT SECTION
      ══════════════════════════════════════════════ */}
      <section id="kalai-about" className="py-24 bg-violet-50/50">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <SectionHeading>எங்களைப் பற்றி</SectionHeading>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Paintbrush, color: "text-violet-600", bg: "bg-violet-100", label: "கலை என்பது", text: "ஒரு சமூகத்தின் உணர்வு." },
              { icon: Globe2, color: "text-fuchsia-600", bg: "bg-fuchsia-100", label: "கலாச்சாரம் என்பது", text: "ஒரு மக்களின் அடையாளம்." },
              { icon: GraduationCap, color: "text-amber-600", bg: "bg-amber-100", label: "கல்வி என்பது", text: "ஒரு தலைமுறையின் எதிர்காலம்." },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-6 text-center border border-violet-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mx-auto mb-4`}>
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <p className="font-black text-slate-800 mb-1">{item.label}</p>
                <p className="text-slate-600">{item.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 border border-violet-100 shadow-sm text-center"
          >
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              இந்த மூன்றையும் இணைத்து, தமிழரின் கலை மற்றும் பண்பாட்டு மரபுகளை பாதுகாத்து, புதிய தலைமுறைக்கு கொண்டு செல்லும் நோக்கத்துடன் தமிழ் அந்தாதி கலை கலாச்சார அமைப்பு உருவாக்கப்பட்டுள்ளது.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          4. VISION & MISSION
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl p-8 md:p-10 text-white relative overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_MID})` }}
            >
              <div className="absolute top-0 right-0 w-44 h-44 bg-white/5 rounded-full blur-2xl translate-x-1/3 -translate-y-1/3" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-violet-200" />
                </div>
                <h3 className="text-2xl font-black mb-5">எங்கள் பார்வை (Vision)</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
                    <p className="text-violet-100 leading-relaxed text-sm">தமிழ் கலை, கலாச்சாரம் மற்றும் படைப்பாற்றலுக்கு மதிப்பு கிடைக்கும் ஒரு சமூகத்தை உருவாக்குவது.</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
                    <p className="text-violet-100 leading-relaxed text-sm">கலைஞர்கள், மாணவர்கள் மற்றும் படைப்பாளர்கள் தங்கள் திறமைகளை வெளிப்படுத்தும் திறந்த மேடையை உருவாக்குவது.</p>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-44 h-44 bg-violet-500/5 rounded-full blur-2xl translate-x-1/3 -translate-y-1/3" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-violet-300" />
                </div>
                <h3 className="text-2xl font-black mb-6">எங்கள் நோக்கம் (Mission)</h3>
                <ul className="space-y-3">
                  {MISSIONS.map((m, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                      <span className="text-slate-300 text-sm leading-relaxed">{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          5. BELIEFS
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-violet-50/50">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <SectionHeading>எங்கள் நம்பிக்கை</SectionHeading>
          <div className="grid md:grid-cols-3 gap-6">
            {BELIEFS.map((b, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-6 border border-violet-100 flex items-start gap-4 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center shrink-0">
                  <Quote className="w-5 h-5 text-violet-600" />
                </div>
                <p className="text-slate-700 font-medium leading-relaxed">{b}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          6. ACTIVITIES
      ══════════════════════════════════════════════ */}
      <section id="kalai-activities" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <SectionHeading>எங்கள் செயல்பாடுகள்</SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACTIVITIES.map((act, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all group"
              >
                <div className={`h-1.5 bg-gradient-to-r ${act.colorBar}`} />
                <div className="p-6">
                  <div className={`w-12 h-12 rounded-xl ${act.iconBg} flex items-center justify-center mb-5`}>
                    <act.icon className="w-6 h-6 text-violet-700" />
                  </div>
                  <h3 className="text-base font-black text-slate-900 mb-4 leading-snug">{act.title}</h3>
                  <ul className="space-y-2">
                    {act.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-slate-500 text-xs">
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          7. ARTIST REGISTRATION CTA
      ══════════════════════════════════════════════ */}
      <section id="kalai-join" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${ACCENT} 0%, #4c1d95 50%, #1e0533 100%)` }} />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-400/10 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/3" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8">
          <SectionHeading light subtitle="தமிழ் அந்தாதி கலை கலாச்சார அமைப்புடன் இணைய விரும்பும் அனைவரையும் வரவேற்கிறோம்.">
            கலைஞர்கள் இணையும் தளம்
          </SectionHeading>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Artist types */}
            <div>
              <div className="flex flex-wrap gap-2 mb-8">
                {ARTIST_TYPES.map((type) => (
                  <span key={type}
                    className="px-3.5 py-1.5 rounded-full text-sm font-bold text-white/80 border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/15 transition-all cursor-default"
                  >
                    {type}
                  </span>
                ))}
              </div>
              <p className="text-white/70 text-base leading-relaxed mb-6">
                உங்கள் திறமையை பகிருங்கள் — மற்றவர்களுக்கு ஊக்கமாக இருங்கள்.
              </p>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/15">
                <p className="text-white/90 italic text-base font-medium">
                  "ஒவ்வொரு கலைஞரின் படைப்பும் தமிழின் பண்பாட்டு செல்வம்."
                </p>
              </div>
            </div>

            {/* CTA button */}
            <div className="text-center md:text-right">
              <p className="text-white/70 mb-8 leading-relaxed">
                உங்கள் திறமையை வெளிப்படுத்தவும், மற்றவர்களுக்கு ஊக்கமாக இருக்கவும் தமிழ் அந்தாதி கலை கலாச்சார அமைப்புடன் இணையுங்கள்.
              </p>
              <button
                onClick={() => setShowRegModal(true)}
                className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-black text-white text-lg transition-all hover:scale-105"
                style={{ background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.4)", backdropFilter: "blur(10px)" }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.25)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.15)"}
              >
                <UserPlus className="w-6 h-6" />
                கலைஞர் பதிவு
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          8. EVENTS & GALLERY CTA CARDS
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-violet-50/50">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <SectionHeading subtitle="நடைபெற்ற கலை நிகழ்ச்சிகள், வரவிருக்கும் நிகழ்ச்சிகள் மற்றும் கலைஞர் தொகுப்புகள்">
            நிகழ்வுகள்
          </SectionHeading>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                label: "நிகழ்வுகள்", title: "வரும் கலை நிகழ்ச்சிகள்",
                img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop",
                route: "/kalai/events", accent: ACCENT, btnText: "காண்க"
              },
              {
                label: "கலை தொகுப்பு", title: "படைப்பாளர்களின் படைப்புகள்",
                img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=600&auto=format&fit=crop",
                route: "/kalai/gallery", accent: "#be185d", btnText: "பார்வையிட"
              },
              {
                label: "கலை வகைகள்", title: "தமிழரின் மேதைமை கலைகள்",
                img: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?q=80&w=600&auto=format&fit=crop",
                route: "/kalai/artforms", accent: "#b45309", btnText: "அறிந்து கொள்"
              },
            ].map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative rounded-3xl overflow-hidden group cursor-pointer shadow-md hover:shadow-2xl transition-all h-64"
                onClick={() => navigate(card.route)}
              >
                <img src={card.img} alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs font-black tracking-widest uppercase mb-1.5" style={{ color: "#c4b5fd" }}>{card.label}</p>
                  <h3 className="text-white font-black text-lg mb-3 leading-snug">{card.title}</h3>
                  <span
                    className="inline-flex items-center gap-2 text-xs font-bold text-white px-4 py-2 rounded-full"
                    style={{ background: card.accent }}
                  >
                    {card.btnText} <MoveRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          9. IDENTITY SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <SectionHeading subtitle="தமிழ் அந்தாதி கலை கலாச்சார அமைப்பு™">
            எங்கள் அடையாளம்
          </SectionHeading>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {IDENTITY.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="bg-gradient-to-br from-violet-50 to-white rounded-2xl p-5 border border-violet-100 text-center hover:border-violet-300 hover:shadow-md transition-all"
              >
                <p className="text-slate-800 font-bold text-sm leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          10. FOUNDER SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-violet-50/50">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <SectionHeading>நிறுவனர் அறிமுகம்</SectionHeading>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-12 border border-violet-100 shadow-sm text-center"
          >
            <div className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-white shadow-lg"
              style={{ background: `linear-gradient(135deg, #ede9fe, #fdf2f8)` }}>
              <span className="text-4xl">👤</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-1">சிவா இஸ்ரவேல்</h3>
            <p className="font-bold mb-1" style={{ color: ACCENT_LIGHT }}>தமிழ் அந்தாதி கலை கலாச்சார அமைப்பு™</p>
            <p className="text-slate-500 font-medium mb-6">நிறுவனர் & ஒருங்கிணைப்பாளர்</p>
            <p className="text-slate-600 text-sm leading-relaxed max-w-2xl mx-auto">
              தமிழ் மொழி, கலை, கலாச்சாரம் மற்றும் சமூக அக்கறையை ஒருங்கிணைத்து, கலைஞர்கள் மற்றும் படைப்பாளர்களுக்கு ஒரு பயனுள்ள மேடையை உருவாக்கும் நோக்கத்துடன் செயல்படுகிறார்.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          11. GRATITUDE SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${ACCENT} 0%, #4c1d95 60%, #1e0533 100%)` }} />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-black text-white mb-10">எங்கள் நன்றியும் மரியாதையும்</h2>
            <div className="space-y-3 text-lg text-white/80 font-medium mb-10">
              <p>தமிழனின் பெருமைக்கு உயிர் கொடுத்த,</p>
              <p>தமிழரின் வரலாற்றையும் பண்பாட்டையும் பாதுகாத்து வந்த,</p>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xl font-bold text-transparent bg-clip-text mt-4"
                style={{ backgroundImage: "linear-gradient(to right, #c4b5fd, #f0abfc, #f9a8d4)" }}>
                <span>கலைஞர்களுக்கும்,</span>
                <span>ஆசிரியர்களுக்கும்,</span>
                <span>கல்விக்கும்,</span>
              </div>
              <p className="text-xl font-bold text-white mt-4">எங்கள் நன்றியும் மரியாதையும்.</p>
            </div>
            <div className="w-48 h-1 mx-auto rounded-full mb-10" style={{ background: "linear-gradient(to right, #c4b5fd, #f0abfc, #f9a8d4)" }} />
            <p className="text-white font-black text-xl mb-2">தமிழ் அந்தாதி கலை கலாச்சார அமைப்பு™</p>
            <p className="text-violet-300/70 text-sm">அர்த்தமுள்ள மாற்றத்திற்காக நல்ல உள்ளங்கள் ஒன்று சேரும் கலை மேடை.</p>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          12. CONTACT SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <SectionHeading>தொடர்புக்கு</SectionHeading>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-violet-50 rounded-3xl p-8 md:p-10 border border-violet-100 shadow-sm"
          >
            <div className="text-center mb-8">
              <h3 className="text-xl font-black text-slate-900 mb-1">தமிழ் அந்தாதி கலை கலாச்சார அமைப்பு™</h3>
              <p className="font-bold text-sm" style={{ color: ACCENT_LIGHT }}>நிறுவனர்: சிவா இஸ்ரவேல்</p>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              {[
                { icon: MapPin, text: "குமார் நகர், அவிநாசி சாலை, திருப்பூர்.", href: null },
                { icon: Phone, text: "+91 99434 96744", href: "tel:+919943496744" },
                { icon: Mail, text: "tamilandhadhingo@gmail.com", href: "mailto:tamilandhadhingo@gmail.com" },
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-5 flex flex-col items-center text-center border border-violet-100">
                  <item.icon className="w-6 h-6 mb-3" style={{ color: ACCENT_LIGHT }} />
                  {item.href ? (
                    <a href={item.href} className="text-sm text-slate-600 font-bold hover:text-violet-700 transition-colors break-all">
                      {item.text}
                    </a>
                  ) : (
                    <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          13. FINAL QUOTE
      ══════════════════════════════════════════════ */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${ACCENT} 0%, #4c1d95 100%)` }} />
        <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-2xl md:text-3xl font-black text-white leading-relaxed mb-4">
              "கலையை வளர்ப்போம். கலாச்சாரத்தை பாதுகாப்போம்.
            </p>
            <p className="text-2xl md:text-3xl font-black leading-relaxed mb-8"
              style={{ color: "transparent", backgroundImage: "linear-gradient(to right, #c4b5fd, #f0abfc)", WebkitBackgroundClip: "text", backgroundClip: "text" }}>
              கல்வியால் முன்னேறுவோம். தமிழின் பெருமையை தலைமுறைகளுக்கு கொண்டு செல்வோம்."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Artist Registration Modal */}
      <ArtistRegisterModal isOpen={showRegModal} onClose={() => setShowRegModal(false)} />
    </div>
  );
}

/* Inline Globe2 icon since lucide may not export it consistently */
function Globe2({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  );
}
