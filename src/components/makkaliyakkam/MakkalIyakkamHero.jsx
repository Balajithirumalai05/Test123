import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Users, BookOpen, Target, Heart, GraduationCap, ArrowRight,
  X, CheckCircle, Share2, Calendar, Shield, Activity,
  Eye, Feather, Scale, Globe, TreePine, HandHeart,
  Sparkles, Quote, Flag, Phone, Mail, MapPin, UserPlus
} from "lucide-react";
import { API_BASE } from "../../utils/api";

/* ── Multi-select options ── */
const WHO_ARE_YOU_OPTIONS = [
  "மாணவர்", "ஆசிரியர்", "பேராசிரியர்", "எழுத்தாளர்", "கவிஞர்",
  "ஓவியர்", "கலைஞர்", "அரசு ஊழியர்", "மருத்துவர்", "வழக்கறிஞர்",
  "விவசாயி", "தொழிலதிபர்", "சமூக சேவகர்", "ஊடகவியலாளர்", "பொதுமக்கள்", "மற்றவை"
];

const CONTRIBUTION_OPTIONS = [
  "கல்வி", "மாணவர் நலன்", "நூலகம்", "வேலைவாய்ப்பு வழிகாட்டுதல்",
  "தமிழ் மொழி வளர்ச்சி", "கலை & இலக்கியம்", "பெண்கள் முன்னேற்றம்",
  "சுற்றுச்சூழல்", "மருத்துவம்", "சமூக நீதி", "மக்கள் நலப்பணிகள்"
];

const HOW_HEARD_OPTIONS = [
  "நண்பர் மூலம்", "சமூக ஊடகம்", "இணையதளம்", "யூடியூப்", "நிகழ்ச்சி மூலம்", "மற்றவை"
];

/* ── Policies ── */
const POLICIES = [
  { icon: Scale, label: "அறம்" },
  { icon: GraduationCap, label: "கல்வி" },
  { icon: Heart, label: "மனிதநேயம்" },
  { icon: Users, label: "சமத்துவம்" },
  { icon: Shield, label: "சமூக நீதி" },
  { icon: BookOpen, label: "தமிழ் மொழி வளர்ச்சி" },
  { icon: Feather, label: "கலை மற்றும் இலக்கிய முன்னேற்றம்" },
  { icon: TreePine, label: "சுற்றுச்சூழல் பாதுகாப்பு" },
  { icon: HandHeart, label: "மக்கள் பங்கேற்பு" },
  { icon: Activity, label: "பொறுப்புணர்வு" },
  { icon: Eye, label: "வெளிப்படைத்தன்மை" },
];

/* ── Missions ── */
const MISSIONS = [
  "தமிழ் மொழி மற்றும் பண்பாட்டை போற்றுதல்.",
  "மாணவர்களின் கல்வி முன்னேற்றத்திற்கு துணை நிற்றல்.",
  "கலை மற்றும் இலக்கிய வளர்ச்சியை ஊக்குவித்தல்.",
  "மக்கள் நலன் சார்ந்த செயல்பாடுகளை முன்னெடுத்தல்.",
  "அரசின் நலத்திட்டங்களை மக்களிடம் கொண்டு சேர்த்தல்.",
  "மக்களின் தேவைகளை சம்பந்தப்பட்ட துறைகளிடம் கொண்டு செல்வது.",
];

/* ── Beliefs ── */
const BELIEFS = [
  "ஒவ்வொரு மாணவரின் வெற்றியும் சமூகத்தின் வெற்றி.",
  "ஒவ்வொரு கலைஞரின் படைப்பும் ஒரு பண்பாட்டின் செல்வம்.",
  "ஒவ்வொரு மனிதரின் கண்ணியமும் பாதுகாக்கப்பட வேண்டிய உரிமை.",
  "ஒவ்வொரு நல்ல செயலுமே சமூக மாற்றத்தின் விதை.",
];

/* ── Pledges ── */
const PLEDGES = [
  "நாம் அறத்தை மதிப்போம்.",
  "நாம் கல்வியை ஊக்குவிப்போம்.",
  "நாம் மனிதநேயத்தை வளர்ப்போம்.",
  "நாம் தமிழை போற்றுவோம்.",
  "நாம் கலாச்சாரத்தை பாதுகாப்போம்.",
  "நாம் இயற்கையை நேசிப்போம்.",
  "நாம் ஒற்றுமையை உருவாக்குவோம்.",
  "நாம் சமூக நலனுக்காக செயல்படுவோம்.",
];

/* ── Activities ── */
const ACTIVITIES = [
  {
    title: "கல்வி",
    icon: GraduationCap,
    colorBar: "from-amber-500 to-orange-500",
    iconBg: "bg-amber-50",
    items: [
      "மாணவர் வழிகாட்டுதல்",
      "கல்வி உதவி தகவல்கள்",
      "நூலக வளர்ச்சி",
      "திறன் மேம்பாட்டு பயிற்சிகள்",
      "வேலைவாய்ப்பு வழிகாட்டுதல்",
    ],
  },
  {
    title: "கலை மற்றும் இலக்கியம்",
    icon: Feather,
    colorBar: "from-orange-500 to-red-500",
    iconBg: "bg-orange-50",
    items: [
      "கவியரங்கங்கள்",
      "கட்டுரை போட்டிகள்",
      "ஓவியப் பயிற்சிகள்",
      "இலக்கிய நிகழ்வுகள்",
      "தமிழ் மொழி வளர்ச்சி நிகழ்ச்சிகள்",
    ],
  },
  {
    title: "சமூக நலன்",
    icon: Heart,
    colorBar: "from-red-500 to-rose-600",
    iconBg: "bg-red-50",
    items: [
      "விழிப்புணர்வு முகாம்கள்",
      "இரத்த தான முகாம்கள்",
      "மருத்துவ முகாம்கள்",
      "சுற்றுச்சூழல் பாதுகாப்பு முயற்சிகள்",
      "மக்கள் குறைதீர் உதவிகள்",
    ],
  },
];

/* ── Section Heading ── */
const SectionHeading = ({ children, subtitle, light }) => (
  <div className="text-center mb-16">
    <div className="flex items-center justify-center gap-4 mb-4">
      <div className={`h-px w-16 ${light ? "bg-white/20" : "bg-amber-200"}`} />
      <h2 className={`text-3xl md:text-4xl font-black ${light ? "text-white" : "text-slate-900"}`}>
        {children}
      </h2>
      <div className={`h-px w-16 ${light ? "bg-white/20" : "bg-amber-200"}`} />
    </div>
    {subtitle && (
      <p className={`text-lg max-w-2xl mx-auto ${light ? "text-white/70" : "text-slate-600"} font-medium`}>
        {subtitle}
      </p>
    )}
  </div>
);

/* ── Checkbox Group Component ── */
const CheckboxGroup = ({ options, selected, onChange, columns = 3 }) => (
  <div className={`grid grid-cols-2 md:grid-cols-${columns} gap-2`}>
    {options.map((opt) => {
      const isChecked = selected.includes(opt);
      return (
        <label
          key={opt}
          className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border cursor-pointer transition-all text-sm font-medium ${
            isChecked
              ? "bg-amber-50 border-amber-400 text-amber-900"
              : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
          }`}
        >
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => {
              if (isChecked) {
                onChange(selected.filter((s) => s !== opt));
              } else {
                onChange([...selected, opt]);
              }
            }}
            className="w-4 h-4 accent-amber-600 rounded"
          />
          <span className="leading-tight">{opt}</span>
        </label>
      );
    })}
  </div>
);

export default function MakkalIyakkamHero() {
  const navigate = useNavigate();

  const [showJoinModal, setShowJoinModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    dob: "",
    age: "",
    phone: "",
    whatsapp: "",
    email: "",
    full_address: "",
    city: "",
    district: "",
    state: "",
    education: "",
    occupation: "",
    who_are_you: [],
    contribution_areas: [],
    how_heard: [],
    reason: "",
    pledge_accepted: false,
  });

  const handleChange = (field) => (e) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.pledge_accepted) {
      alert("உறுப்பினர் உறுதிமொழியை ஏற்றுக்கொள்ள வேண்டும்.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        age: formData.age ? parseInt(formData.age) : null,
        join_type: "supporter",
      };
      const response = await fetch(`${API_BASE}/makkal-iyakkam/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        setSubmitted(true);
        setFormData({
          name: "", gender: "", dob: "", age: "", phone: "", whatsapp: "",
          email: "", full_address: "", city: "", district: "", state: "",
          education: "", occupation: "", who_are_you: [], contribution_areas: [],
          how_heard: [], reason: "", pledge_accepted: false,
        });
      } else {
        alert("பதிவு செய்வதில் பிழை ஏற்பட்டது. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.");
      }
    } catch {
      alert("சர்வர் தொடர்பு பிழை. சற்று நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="font-sans overflow-x-hidden pt-20">

      {/* ══════════════════════════════════════════════
          1. HERO SECTION
      ══════════════════════════════════════════════ */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Warm dark amber-brown gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-950 via-orange-950 to-slate-950" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-600/15 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-700/15 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />

        {/* Amber stripe at top */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-amber-500/10 border border-amber-400/25 mb-8 backdrop-blur-md"
          >
            <Flag className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-bold tracking-[0.15em] text-amber-300 uppercase">
              தமிழ் அந்தாதி தொண்டு அறக்கட்டளையின் மக்கள் இயக்கம்
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight"
          >
            தமிழ் அந்தாதி{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300">
              இயக்கம்
            </span>
            <span className="text-white/50 text-3xl md:text-4xl align-super ml-1">™️</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl md:text-2xl text-amber-200/80 font-bold mb-4"
          >
            மக்களையும் அரசையும் இணைக்கும் பாலம்
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            அர்த்தமுள்ள மாற்றத்திற்காக நல்ல உள்ளங்கள் ஒன்று சேரும் மக்கள் இயக்கம்
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <button
              onClick={() => setShowJoinModal(true)}
              className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg shadow-amber-600/40 hover:shadow-amber-500/50 text-lg"
            >
              <UserPlus className="w-5 h-5" />
              ஆதரவாளராக இணைக
            </button>
            <button
              onClick={() => navigate("/makkaliyakkam/nominations")}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold transition-all border border-white/20 backdrop-blur-sm text-lg"
            >
              சாதனையாளர்கள் பதிவு <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          2. WELCOME SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10">
          <SectionHeading>வரவேற்கிறோம்</SectionHeading>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-medium max-w-3xl mx-auto">
              தமிழ் அந்தாதி இயக்கம் என்பது ஒரு அமைப்பு மட்டுமல்ல.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
              {[
                { text: "இது ஒரு சிந்தனை", icon: Sparkles },
                { text: "இது ஒரு பொறுப்பு", icon: Shield },
                { text: "இது ஒரு சமூகப் பயணம்", icon: Globe },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="flex items-center gap-3 bg-gradient-to-br from-amber-50 to-white px-6 py-4 rounded-2xl border border-amber-100 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-amber-600" />
                  </div>
                  <span className="text-lg font-bold text-amber-900">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <div className="bg-slate-50 rounded-3xl p-8 md:p-10 border border-slate-100 mt-12">
              <p className="text-slate-700 text-base md:text-lg leading-relaxed">
                தமிழ் மொழி, தமிழ் பண்பாடு, கல்வி, மனிதநேயம், சமூக நீதி, கலை, இலக்கியம் மற்றும் மக்கள் நலன் ஆகியவற்றை மையமாகக் கொண்டு செயல்படும் மக்கள் இயக்கமே தமிழ் அந்தாதி இயக்கம்.
              </p>
            </div>

            <div className="space-y-3 text-slate-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mt-8">
              <p>நல்ல சமூகம் உருவாக நல்ல சிந்தனைகள் தேவை.</p>
              <p>நல்ல சிந்தனைகள் செயலாக மாற நல்ல உள்ளங்கள் தேவை.</p>
              <p className="font-bold text-amber-800">
                அத்தகைய நல்ல உள்ளங்களை ஒன்றிணைத்து சமூகத்திற்கு பயனுள்ள மாற்றங்களை உருவாக்கும் மேடையாக தமிழ் அந்தாதி இயக்கம் செயல்படுகிறது.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          3. ABOUT SECTION
      ══════════════════════════════════════════════ */}
      <section id="makkal-about" className="py-24 bg-amber-50/40">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <SectionHeading subtitle="தமிழ் அந்தாதி இயக்கம் என்பது தமிழ் அந்தாதி தொண்டு அறக்கட்டளையின் மக்கள் பங்கேற்பு இயக்கமாகும்.">
            எங்களைப் பற்றி
          </SectionHeading>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 border border-amber-100 shadow-sm"
            >
              <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center mb-6">
                <CheckCircle className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4">நாங்கள் என்ன</h3>
              <p className="text-slate-600 leading-relaxed">
                சமூக அக்கறை கொண்ட மக்களை ஒன்றிணைத்து கல்வி, கலை, தமிழ், மனிதநேயம் மற்றும் மக்கள் நலன் சார்ந்த பணிகளை முன்னெடுக்கும் மக்கள் இயக்கமாக செயல்படுகிறது.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 border border-red-100 shadow-sm"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mb-6">
                <X className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4">நாங்கள் அல்ல</h3>
              <div className="space-y-3 text-slate-600 leading-relaxed">
                <p>❌ இந்த இயக்கம் எந்த ஒரு அரசியல் கட்சியினதும் கிளை அல்ல.</p>
                <p>❌ எந்த ஒரு சாதி, மத, மொழி, இன வேறுபாடுகளையும் முன்னிறுத்தும் அமைப்பும் அல்ல.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          4. VISION & MISSION SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-2xl translate-x-1/3 -translate-y-1/3" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6 backdrop-blur">
                  <Eye className="w-7 h-7 text-amber-100" />
                </div>
                <h3 className="text-2xl font-black mb-4">எங்கள் பார்வை (Vision)</h3>
                <p className="text-amber-50 text-lg leading-relaxed">
                  அறம், கல்வி, மனிதநேயம், சமத்துவம் மற்றும் சமூகப் பொறுப்புணர்வு நிறைந்த சமூகத்தை உருவாக்குவது.
                </p>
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
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-2xl translate-x-1/3 -translate-y-1/3" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6 backdrop-blur">
                  <Target className="w-7 h-7 text-amber-300" />
                </div>
                <h3 className="text-2xl font-black mb-6">எங்கள் இலக்கு (Mission)</h3>
                <ul className="space-y-3">
                  {MISSIONS.map((m, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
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
          5. POLICIES SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-amber-50/40">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <SectionHeading>எங்கள் கொள்கைகள்</SectionHeading>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {POLICIES.map((p, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-2xl p-5 flex flex-col items-center text-center border border-amber-100 hover:border-amber-300 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center mb-3 group-hover:bg-amber-100 transition-colors">
                  <p.icon className="w-6 h-6 text-amber-600" />
                </div>
                <span className="text-sm font-bold text-slate-800">{p.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          6. BELIEFS SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <SectionHeading>எங்கள் நம்பிக்கை</SectionHeading>

          <div className="grid md:grid-cols-2 gap-6">
            {BELIEFS.map((b, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gradient-to-br from-amber-50 to-white rounded-3xl p-6 border border-amber-100 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                  <Quote className="w-5 h-5 text-amber-600" />
                </div>
                <p className="text-slate-700 font-medium leading-relaxed text-base">{b}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          7. ACTIVITIES SECTION
      ══════════════════════════════════════════════ */}
      <section id="makkal-activities" className="py-24 bg-amber-50/40">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <SectionHeading>எங்கள் செயல்பாடுகள்</SectionHeading>

          <div className="grid md:grid-cols-3 gap-8">
            {ACTIVITIES.map((act, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden border border-amber-100 shadow-sm hover:shadow-lg transition-all group"
              >
                <div className={`h-2 w-full bg-gradient-to-r ${act.colorBar}`} />
                <div className="p-8">
                  <div className={`w-14 h-14 rounded-2xl ${act.iconBg} flex items-center justify-center mb-6`}>
                    <act.icon className="w-7 h-7 text-amber-700" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-5">{act.title}</h3>
                  <ul className="space-y-3">
                    {act.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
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
          8. FLAG SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <SectionHeading subtitle="கொடியின் நிறங்கள் சொல்லும் செய்தி">
            தமிழ் அந்தாதி கொடி
          </SectionHeading>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                color: "ஊதா",
                circleBg: "bg-purple-600",
                borderColor: "border-purple-200",
                lightBg: "bg-purple-50",
                textColor: "text-purple-700",
                desc: "அறிவு, சிந்தனை, படைப்பாற்றல், பண்பாட்டு பெருமை மற்றும் முன்னேற்றத்தை குறிக்கிறது.",
              },
              {
                color: "வெள்ளை",
                circleBg: "bg-white",
                borderColor: "border-slate-300",
                lightBg: "bg-slate-50",
                textColor: "text-slate-700",
                desc: "அமைதி, நேர்மை, ஒற்றுமை, வெளிப்படைத்தன்மை மற்றும் மக்கள் நம்பிக்கையை குறிக்கிறது.",
              },
              {
                color: "கருப்பு",
                circleBg: "bg-zinc-900",
                borderColor: "border-zinc-200",
                lightBg: "bg-zinc-50",
                textColor: "text-zinc-800",
                desc: "உறுதி, பொறுப்பு, உழைப்பு, சமூக அக்கறை மற்றும் நிலைத்தன்மையை குறிக்கிறது.",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`${item.lightBg} rounded-3xl p-8 border ${item.borderColor} text-center group hover:shadow-lg transition-all`}
              >
                <div className={`w-20 h-20 ${item.circleBg} rounded-full mx-auto mb-6 shadow-lg border-4 border-white group-hover:scale-110 transition-transform`} />
                <h3 className={`text-2xl font-black ${item.textColor} mb-4`}>{item.color}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Identity statements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-gradient-to-r from-amber-50 via-white to-amber-50 rounded-3xl p-8 md:p-10 border border-amber-100"
          >
            <h3 className="text-2xl font-black text-center text-slate-900 mb-8">எங்கள் அடையாளம்</h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              {[
                { text: "தமிழ் அந்தாதியின் முகம் அதன் கொடி." },
                { text: "தமிழ் அந்தாதியின் வலிமை அதன் கொள்கைகள்." },
                { text: "தமிழ் அந்தாதியின் பெருமை அதன் மக்கள் சேவை." },
              ].map((item, idx) => (
                <div key={idx} className="px-4">
                  <p className="text-slate-700 font-medium text-lg">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          9. FOUNDER SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-amber-50/40">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <SectionHeading>நிறுவனர் & ஒருங்கிணைப்பாளர்</SectionHeading>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-12 border border-amber-100 shadow-sm text-center"
          >
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-amber-100 to-orange-50 mx-auto mb-6 flex items-center justify-center border-4 border-white shadow-lg">
              <span className="text-4xl">👤</span>
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-2">சிவா இஸ்ரவேல்</h3>
            <p className="text-amber-600 font-bold mb-2">தமிழ் அந்தாதி தொண்டு அறக்கட்டளை</p>
            <p className="text-slate-500 font-medium mb-8">நிறுவனர் மற்றும் ஒருங்கிணைப்பாளர்</p>
            <div className="bg-slate-50 rounded-2xl p-6 max-w-2xl mx-auto">
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                அறம், கல்வி, மனிதநேயம், தமிழ் மற்றும் மக்கள் நலன் ஆகியவற்றின் அடிப்படையில் சமூக அக்கறை கொண்ட மக்களை ஒன்றிணைத்து பயனுள்ள சமூக மாற்றங்களை உருவாக்க வேண்டும் என்ற நோக்கத்துடன் தமிழ் அந்தாதி இயக்கத்தை முன்னெடுத்து வருகிறார்.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          10. PLEDGE SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-950 via-orange-950 to-slate-950" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/3" />

        <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10">
          <SectionHeading light>எங்கள் உறுதிமொழி</SectionHeading>

          <div className="grid sm:grid-cols-2 gap-4">
            {PLEDGES.map((pledge, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 flex items-center gap-4 hover:bg-white/10 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-4 h-4 text-amber-300" />
                </div>
                <span className="text-white/90 font-medium">{pledge}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          11. SUPPORT CTA SECTION
      ══════════════════════════════════════════════ */}
      <section id="makkal-join" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <SectionHeading subtitle="அர்த்தமுள்ள மாற்றத்திற்காக நல்ல உள்ளங்கள் ஒன்று சேரும் மக்கள் இயக்கம்">
            தமிழ் அந்தாதி இயக்கத்தை ஆதரிக்க
          </SectionHeading>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 md:p-12 border border-amber-200 text-center"
          >
            <p className="text-slate-600 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
              இயக்கத்தை ஆதரிக்க விரும்பும் அனைவரும் ஆதரவாளர் மற்றும் தன்னார்வலர் பதிவில் இணைந்து கொள்ளலாம்.
            </p>
            <button
              onClick={() => setShowJoinModal(true)}
              className="inline-flex items-center gap-3 bg-amber-600 hover:bg-amber-500 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-amber-600/30 hover:shadow-amber-500/40"
            >
              <UserPlus className="w-6 h-6" />
              ஆதரவாளராக இணைக
            </button>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          12. CONTACT SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 bg-amber-50/40">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <SectionHeading>தொடர்புக்கு</SectionHeading>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-10 border border-amber-100 shadow-sm"
          >
            <div className="text-center mb-8">
              <h3 className="text-xl font-black text-slate-900 mb-1">தமிழ் அந்தாதி இயக்கம்™️</h3>
              <p className="text-slate-500 text-sm">தமிழ் அந்தாதி தொண்டு அறக்கட்டளையின் மக்கள் இயக்கம்</p>
              <p className="text-amber-600 font-bold text-sm mt-2">நிறுவனர்: சிவா இஸ்ரவேல்</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { icon: MapPin, text: "குமார் நகர், அவிநாசி சாலை, திருப்பூர்.", href: null },
                { icon: Phone, text: "+91 99434 96744", href: "tel:+919943496744" },
                { icon: Mail, text: "tamilandhadhingo@gmail.com", href: "mailto:tamilandhadhingo@gmail.com" },
              ].map((item, idx) => (
                <div key={idx} className="bg-amber-50 rounded-2xl p-5 flex flex-col items-center text-center">
                  <item.icon className="w-6 h-6 text-amber-600 mb-3" />
                  {item.href ? (
                    <a href={item.href} className="text-sm text-slate-600 font-bold hover:text-amber-600 transition-colors break-all">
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
          13. FINAL CALL SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-950 via-orange-950 to-slate-950" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />

        <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-black text-white mb-6">இறுதி அழைப்பு</h2>
            <p className="text-amber-200/80 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              தமிழை நேசிப்பவர்கள் மட்டும் அல்ல, தமிழுக்காக பொறுப்பு ஏற்கத் துணிபவர்கள் ஒன்று சேரும் மக்கள் இயக்கம்.
            </p>

            <div className="text-2xl md:text-3xl font-black text-white mb-12 leading-relaxed">
              <p className="mb-2">வாருங்கள்...</p>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300">
                <span>கற்போம்.</span>
                <span>பகிர்வோம்.</span>
                <span>செயல்படுவோம்.</span>
              </div>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mt-2 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300">
                <span>ஒன்றிணைவோம்.</span>
                <span>வளர்வோம்.</span>
              </div>
              <p className="mt-4 text-white">தமிழால் உயர்வோம்!</p>
            </div>

            <p className="text-xl font-bold text-amber-300 mb-8">ஒன்றிணைந்து செயல்படுவோம்!</p>

            <div className="w-48 h-1 flex mx-auto rounded-full overflow-hidden mb-8">
              <div className="flex-1 bg-amber-500" />
              <div className="flex-1 bg-orange-400" />
              <div className="flex-1 bg-amber-600" />
            </div>

            <div>
              <p className="text-white font-black text-lg">தமிழ் அந்தாதி இயக்கம்™️</p>
              <p className="text-amber-300/70 text-sm mt-1">அர்த்தமுள்ள மாற்றத்திற்காக நல்ல உள்ளங்கள் ஒன்று சேரும் மக்கள் இயக்கம்.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          REGISTRATION FORM MODAL
      ══════════════════════════════════════════════ */}
      <AnimatePresence>
        {showJoinModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col relative"
            >
              {/* Amber gradient top bar */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400" />

              <div className="flex justify-between items-center p-6 border-b border-slate-100 pt-8">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">ஆதரவாளர் பதிவு</h2>
                  <p className="text-sm text-slate-500 mt-1">தமிழ் அந்தாதி இயக்கத்தில் இணைய கீழே உள்ள படிவத்தை நிரப்பவும்</p>
                </div>
                <button
                  onClick={() => { setShowJoinModal(false); setSubmitted(false); }}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-slate-500" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto custom-scrollbar">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">நன்றி! 🙏</h3>
                    <p className="text-slate-600 mb-8 max-w-md mx-auto">
                      உங்கள் பதிவு வெற்றிகரமாக பெறப்பட்டது. எங்கள் குழு விரைவில் உங்களை தொடர்பு கொள்வார்கள்.
                    </p>
                    <button
                      onClick={() => { setShowJoinModal(false); setSubmitted(false); }}
                      className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition"
                    >
                      மூடவும்
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">

                    {/* Name + Gender */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">முழுப்பெயர் *</label>
                        <input required type="text" value={formData.name} onChange={handleChange("name")}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">பாலினம்</label>
                        <select value={formData.gender} onChange={handleChange("gender")}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition appearance-none">
                          <option value="">தேர்ந்தெடுக்கவும்</option>
                          <option value="ஆண்">ஆண்</option>
                          <option value="பெண்">பெண்</option>
                          <option value="மற்றவை">மற்றவை</option>
                        </select>
                      </div>
                    </div>

                    {/* DOB + Age */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">பிறந்த தேதி</label>
                        <input type="date" value={formData.dob} onChange={handleChange("dob")}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">வயது</label>
                        <input type="number" min="1" max="150" value={formData.age} onChange={handleChange("age")}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition" />
                      </div>
                    </div>

                    {/* Phone + WhatsApp */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">மொபைல் எண் *</label>
                        <input required type="tel" value={formData.phone} onChange={handleChange("phone")}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">வாட்ஸ்அப் எண்</label>
                        <input type="tel" value={formData.whatsapp} onChange={handleChange("whatsapp")}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition" />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">மின்னஞ்சல் முகவரி</label>
                      <input type="email" value={formData.email} onChange={handleChange("email")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition" />
                    </div>

                    {/* Full Address */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">முழு முகவரி</label>
                      <textarea rows="2" value={formData.full_address} onChange={handleChange("full_address")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition resize-none" />
                    </div>

                    {/* City + District + State */}
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">ஊர்</label>
                        <input type="text" value={formData.city} onChange={handleChange("city")}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">மாவட்டம்</label>
                        <input type="text" value={formData.district} onChange={handleChange("district")}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">மாநிலம்</label>
                        <input type="text" value={formData.state} onChange={handleChange("state")}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition" />
                      </div>
                    </div>

                    {/* Education + Occupation */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">கல்வித்தகுதி</label>
                        <input type="text" value={formData.education} onChange={handleChange("education")}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">தொழில்</label>
                        <input type="text" value={formData.occupation} onChange={handleChange("occupation")}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-400 transition" />
                      </div>
                    </div>

                    {/* Who are you? */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-3">நீங்கள் யார்?</label>
                      <CheckboxGroup
                        options={WHO_ARE_YOU_OPTIONS}
                        selected={formData.who_are_you}
                        onChange={(v) => setFormData((prev) => ({ ...prev, who_are_you: v }))}
                        columns={4}
                      />
                    </div>

                    {/* Contribution Areas */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-3">எந்த துறையில் பங்களிக்க விரும்புகிறீர்கள்?</label>
                      <CheckboxGroup
                        options={CONTRIBUTION_OPTIONS}
                        selected={formData.contribution_areas}
                        onChange={(v) => setFormData((prev) => ({ ...prev, contribution_areas: v }))}
                        columns={3}
                      />
                    </div>

                    {/* How heard */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-3">நீங்கள் தமிழ் அந்தாதி இயக்கத்தை எவ்வாறு அறிந்தீர்கள்?</label>
                      <CheckboxGroup
                        options={HOW_HEARD_OPTIONS}
                        selected={formData.how_heard}
                        onChange={(v) => setFormData((prev) => ({ ...prev, how_heard: v }))}
                        columns={3}
                      />
                    </div>

                    {/* Pledge */}
                    <div className="bg-amber-50 p-5 rounded-xl border border-amber-200">
                      <h4 className="text-sm font-black text-amber-800 mb-3">உறுப்பினர் உறுதிமொழி</h4>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        "தமிழ் அந்தாதி இயக்கத்தின் கொள்கைகள், மனிதநேய மதிப்புகள் மற்றும் சமூக நலன் சார்ந்த நோக்கங்களை மதித்து, நேர்மையுடனும் பொறுப்புடனும் செயல்பட உறுதியளிக்கிறேன்."
                      </p>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.pledge_accepted}
                          onChange={(e) => setFormData((prev) => ({ ...prev, pledge_accepted: e.target.checked }))}
                          className="w-5 h-5 accent-amber-600 rounded"
                        />
                        <span className="text-sm font-bold text-amber-900">ஒப்புக்கொள்கிறேன் *</span>
                      </label>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-amber-600 hover:bg-amber-500 text-white py-4 rounded-xl font-black text-lg transition-all shadow-lg shadow-amber-600/30 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {submitting ? "பதிவாகிறது..." : "பதிவு செய்க"}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
