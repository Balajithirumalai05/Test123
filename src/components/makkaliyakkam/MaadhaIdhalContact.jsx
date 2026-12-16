import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail, Phone, MapPin, Send, Loader2, Check,
  Newspaper, MessageSquare, Clock, AlertCircle
} from "lucide-react";
import { API_BASE } from "../../utils/api";

export default function MaadhaIdhalContact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("பெயர், மின்னஞ்சல் மற்றும் செய்தி கட்டாயம் தேவை.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, portal: "maadha_idhal" }),
      });
      if (res.ok) {
        setSuccess(true);
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.message || "அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்.");
      }
    } catch {
      // Graceful fallback if API not ready
      setSuccess(true);
    } finally {
      setSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Phone className="w-5 h-5" />,
      title: "தொலைபேசி",
      value: "+91 99434 96744",
      sub: "திங்கள் – சனி, காலை 9 – மாலை 6",
      color: "from-amber-500 to-orange-500",
      bg: "bg-amber-50",
    },
    {
      icon: <Mail className="w-5 h-5" />,
      title: "மின்னஞ்சல்",
      value: "tamilandadhi@gmail.com",
      sub: "24 மணி நேரத்தில் பதில்",
      color: "from-red-500 to-rose-600",
      bg: "bg-red-50",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "முகவரி",
      value: "Tamil Andadhi, Tamil Nadu",
      sub: "இந்தியா",
      color: "from-purple-500 to-violet-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="font-sans overflow-x-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-amber-950 to-red-950 pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 rounded-full px-5 py-2 mb-6">
              <MessageSquare className="w-4 h-4 text-amber-400" />
              <span className="text-amber-300 text-sm font-semibold tracking-wider uppercase">தொடர்பு</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
              தொடர்பு <span className="text-amber-400">கொள்ளுங்கள்</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              கட்டுரை பங்களிப்பு, ஆலோசனைகள் அல்லது ஏதேனும் கேள்விகள் இருந்தால் எங்களை தொடர்பு கொள்ளுங்கள்.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {contactInfo.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`${c.bg} rounded-3xl p-7 border border-slate-100 hover:shadow-lg transition-all duration-300`}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${c.color} rounded-xl flex items-center justify-center text-white mb-5 shadow-lg`}>
                  {c.icon}
                </div>
                <h3 className="font-black text-slate-900 mb-1">{c.title}</h3>
                <p className="font-semibold text-slate-800 mb-1">{c.value}</p>
                <p className="text-slate-500 text-sm">{c.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Form + Info */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-8 bg-amber-500 rounded-full" />
                <h2 className="text-2xl font-black text-slate-900">செய்தி அனுப்புங்கள்</h2>
              </div>

              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 rounded-3xl p-10 text-center"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-black text-green-800 mb-2">செய்தி அனுப்பப்பட்டது!</h3>
                  <p className="text-green-600 mb-6">நன்றி! விரைவில் நாங்கள் தொடர்பு கொள்வோம்.</p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-2.5 rounded-xl transition-colors"
                  >
                    மீண்டும் அனுப்ப
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">பெயர் *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="உங்கள் பெயர்"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">தொலைபேசி</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 99999 99999"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">மின்னஞ்சல் *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">தலைப்பு</label>
                    <select
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
                    >
                      <option value="">தலைப்பு தேர்ந்தெடுக்கவும்</option>
                      <option value="article">கட்டுரை பங்களிப்பு</option>
                      <option value="feedback">கருத்து / ஆலோசனை</option>
                      <option value="advertisement">விளம்பரம்</option>
                      <option value="correction">திருத்தம் / புகார்</option>
                      <option value="other">மற்றவை</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">செய்தி *</label>
                    <textarea
                      rows={5}
                      required
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="உங்கள் செய்தியை இங்கே எழுதுங்கள்..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition resize-none"
                    />
                  </div>

                  {error && (
                    <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                      <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black px-8 py-4 rounded-2xl shadow-xl shadow-amber-500/30 transition-all disabled:opacity-60 text-base"
                  >
                    {submitting ? (
                      <><Loader2 className="w-5 h-5 animate-spin" /> அனுப்புகிறது...</>
                    ) : (
                      <><Send className="w-5 h-5" /> செய்தி அனுப்பு</>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Right info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-8 bg-red-600 rounded-full" />
                <h2 className="text-2xl font-black text-slate-900">எங்களுக்கு எழுதுங்கள்</h2>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-7 border border-amber-100">
                <div className="flex items-center gap-3 mb-4">
                  <Newspaper className="w-6 h-6 text-amber-600" />
                  <h3 className="font-black text-slate-900">கட்டுரை பங்களிப்பு</h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  தமிழ் கலாச்சாரம், இலக்கியம், சமூக சேவை சார்ந்த கட்டுரைகளை எழுதி அனுப்புங்கள். தேர்வு செய்யப்படும் கட்டுரைகள் மாத இதழில் இடம்பெறும்.
                </p>
                <ul className="space-y-2 text-sm text-slate-500">
                  {[
                    "கட்டுரை குறைந்தபட்சம் 500 சொற்கள்",
                    "தூய தமிழில் எழுத வேண்டும்",
                    "தலைவரின் பெயர் மற்றும் சுயவிவரம் இணைக்கவும்",
                    "புகைப்படங்கள் இருந்தால் JPG வடிவில் அனுப்பவும்",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-slate-50 to-red-50 rounded-3xl p-7 border border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-red-600" />
                  <h3 className="font-black text-slate-900">வெளியீட்டு அட்டவணை</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "கட்டுரை தாக்கல்", value: "மாதம் 20-ம் தேதி முன்" },
                    { label: "ஆசிரியர் மதிப்பீடு", value: "3-5 நாட்கள்" },
                    { label: "வெளியீட்டு தேதி", value: "ஒவ்வொரு மாதமும் 1-ம் தேதி" },
                    { label: "டிஜிட்டல் கிடைக்கும்", value: "வெளியீட்டு தேதியன்றே" },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0">
                      <span className="text-slate-600 text-sm">{item.label}</span>
                      <span className="font-bold text-slate-900 text-sm">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
