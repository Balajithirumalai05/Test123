import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

export default function KalaiContact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="min-h-screen bg-white pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-100 text-violet-700 text-xs font-black tracking-widest uppercase mb-4">
            <Mail className="w-3.5 h-3.5" /> தொடர்பு
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            எங்களை{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#581c87] to-[#7c3aed]">
              தொடர்புகொள்ளுங்கள்
            </span>
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            கலை நிகழ்வுகளில் பங்கேற்க, ஒத்துழைக்க அல்லது கேள்விகள் கேட்க தொடர்பு கொள்ளுங்கள்.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Contact Info cards */}
          <div className="space-y-5">
            {[
              {
                icon: <Phone className="w-5 h-5" />,
                label: "தொலைபேசி",
                value: "+91 99434 96744",
                color: "#581c87",
                bg: "#f5f3ff",
              },
              {
                icon: <Mail className="w-5 h-5" />,
                label: "மின்னஞ்சல்",
                value: "kalai@tamilandhadhi.org",
                color: "#7c3aed",
                bg: "#fdf2f8",
              },
              {
                icon: <MapPin className="w-5 h-5" />,
                label: "முகவரி",
                value: "தமிழ் அந்தாதி கலை மேடை, சென்னை, தமிழ்நாடு",
                color: "#ea580c",
                bg: "#fff7ed",
              },
            ].map((info, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-start gap-4"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: info.bg, color: info.color }}
                >
                  {info.icon}
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    {info.label}
                  </p>
                  <p className="text-slate-800 font-semibold text-sm leading-snug">{info.value}</p>
                </div>
              </motion.div>
            ))}

            {/* Art form tags */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 }}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
            >
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
                நாங்கள் நிகழ்த்துபவை
              </p>
              <div className="flex flex-wrap gap-2">
                {["இசை", "நடனம்", "நாடகம்", "ஓவியம்", "கோலம்", "சிற்பம்"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-bold text-violet-700 bg-violet-100 border border-violet-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="lg:col-span-2 bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#581c87] via-[#7c3aed] to-[#a855f7]" />
            <div className="p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <CheckCircle className="w-16 h-16 text-violet-700 mb-5" />
                  <h3 className="text-2xl font-black text-slate-900 mb-2">நன்றி!</h3>
                  <p className="text-slate-500 text-base">
                    உங்கள் செய்தி கிடைத்தது. விரைவில் தொடர்பு கொள்கிறோம்.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-black text-slate-600 uppercase tracking-widest mb-2">
                        பெயர் *
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="உங்கள் பெயர்"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 text-slate-800 text-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-600 uppercase tracking-widest mb-2">
                        மின்னஞ்சல் *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="உங்கள் மின்னஞ்சல்"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 text-slate-800 text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-slate-600 uppercase tracking-widest mb-2">
                      தலைப்பு *
                    </label>
                    <input
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="செய்தியின் தலைப்பு"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 text-slate-800 text-sm transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-slate-600 uppercase tracking-widest mb-2">
                      செய்தி *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="உங்கள் செய்தியை இங்கே எழுதுங்கள்..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 text-slate-800 text-sm transition-all resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-3 py-4 bg-gradient-to-r from-[#581c87] to-[#7c3aed] text-white font-black rounded-xl shadow-lg shadow-violet-700/25 hover:shadow-xl transition-shadow"
                  >
                    <Send className="w-4 h-4" />
                    <span>செய்தி அனுப்பு</span>
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
