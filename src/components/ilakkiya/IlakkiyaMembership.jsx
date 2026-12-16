import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { API_BASE } from "../../utils/api";

export default function IlakkiyaMembership() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", interest: "கவிதை", experience: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/memberships`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        const data = await res.json();
        alert("பிழை: " + (data.message || "விண்ணப்பத்தை அனுப்ப முடியவில்லை"));
      }
    } catch (err) {
      console.error(err);
      alert("சேவையகத்தை அணுக முடியவில்லை.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#fdfaf5] px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md"
        >
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-slate-800 font-black text-2xl mb-3">நன்றி! வரவேற்கிறோம்</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            உங்கள் விண்ணப்பம் பெறப்பட்டது. 24 மணி நேரத்தில் தொடர்பு கொள்வோம்.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-6 px-6 py-2 rounded-lg text-sm font-bold text-amber-800 border border-amber-700 hover:bg-amber-50 transition"
          >
            மீண்டும் நிரப்பு
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <section className="bg-[#fdfaf5] py-20 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4"
            style={{ background: "#FFFBEB", color: "#92400e", border: "1px solid #d97706" }}>
            உறுப்பினர் பதிவு
          </span>
          <h2 className="text-slate-800 font-black text-3xl sm:text-4xl mb-4">
            எங்களுடன் இணையுங்கள்
          </h2>
          <p className="text-slate-500 max-w-md mx-auto text-sm">
            இலக்கிய உலகில் உங்கள் பயணத்தை தொடங்குங்கள் — இனி நீங்கள் தனியல்ல.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-slate-700 font-black text-xl mb-6">உறுப்பினராவதால் கிடைப்பவை</h3>
            <div className="space-y-4">
              {[
                { icon: "🎤", title: "கவியரங்க மேடை", desc: "அனைத்து கவியரங்கங்களிலும் பங்கேற்க இலவச அனுமதி" },
                { icon: "📚", title: "நூல் வெளியீடு உதவி", desc: "உங்கள் படைப்புகளை நூலாக மாற்ற நேர்டியான ஆலோசனை" },
                { icon: "🏆", title: "விருது வாய்ப்பு", desc: "ஆண்டுதோறும் சிறந்த படைப்பாளர் விருதிற்கு தகுதி" },
                { icon: "🌐", title: "டிஜிட்டல் வெளியீடு", desc: "உங்கள் படைப்புகள் எங்கள் இணையதளம் மற்றும் சமூக ஊடகங்களில்" },
                { icon: "🤝", title: "நெட்வொர்க்", desc: "500+ படைப்பாளர்களுடன் தொடர்பு கொள்ள வாய்ப்பு" },
              ].map((b) => (
                <div key={b.title} className="flex gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                  <span className="text-2xl flex-shrink-0 mt-0.5">{b.icon}</span>
                  <div>
                    <p className="text-slate-800 font-bold text-sm mb-0.5">{b.title}</p>
                    <p className="text-slate-500 text-xs leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-2xl p-8 border border-slate-100 shadow-md"
          >
            <h3 className="text-slate-800 font-black text-xl mb-6">விண்ணப்பம் செய்யுங்கள்</h3>
            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-slate-600 text-xs font-bold mb-1.5 uppercase tracking-wide">
                  பெயர் *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="உங்கள் பெயர்"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-amber-500 transition"
                />
              </div>

              <div>
                <label className="block text-slate-600 text-xs font-bold mb-1.5 uppercase tracking-wide">
                  கைபேசி எண் *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 99434 96744"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-amber-500 transition"
                />
              </div>

              <div>
                <label className="block text-slate-600 text-xs font-bold mb-1.5 uppercase tracking-wide">
                  மின்னஞ்சல்
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-amber-500 transition"
                />
              </div>

              <div>
                <label className="block text-slate-600 text-xs font-bold mb-1.5 uppercase tracking-wide">
                  ஆர்வமுள்ள துறை
                </label>
                <select
                  value={form.interest}
                  onChange={(e) => setForm({ ...form, interest: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-amber-500 transition bg-white"
                >
                  {["கவிதை", "சிறுகதை", "நாவல்", "கட்டுரை", "நாடகம்", "மொழிபெயர்ப்பு"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 text-xs font-bold mb-1.5 uppercase tracking-wide">
                  இலக்கிய அனுபவம்
                </label>
                <textarea
                  rows={3}
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  placeholder="உங்கள் வெளியிடப்பட்ட படைப்புகள் அல்லது அனுபவத்தை சுருக்கமாக குறிப்பிடுங்கள்..."
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-amber-500 transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-lg font-black text-sm text-[#1a0a00] transition-all hover:scale-[1.02] active:scale-[0.98] ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                style={{ background: "linear-gradient(90deg, #d4a843, #e8c46a)" }}
              >
                {loading ? "அனுப்பப்படுகிறது..." : "உறுப்பினர் ஆகுங்கள் →"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
