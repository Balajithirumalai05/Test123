import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, Phone, MapPin, User, Check, Loader2, Newspaper,
  ArrowRight, BookOpen, Star, Send
} from "lucide-react";
import { API_BASE } from "../../utils/api";

const PLANS = [
  {
    id: "monthly",
    label: "மாதாந்திர",
    sublabel: "Monthly",
    price: "₹50",
    period: "/ மாதம்",
    desc: "ஒவ்வொரு மாதமும் ஒரு இதழ் பெறுங்கள்",
    color: "from-amber-500 to-orange-500",
    border: "border-amber-400",
    badge: null,
  },
  {
    id: "halfyearly",
    label: "அரையாண்டு",
    sublabel: "Half-Yearly",
    price: "₹250",
    period: "/ 6 மாதங்கள்",
    desc: "6 மாத இதழ்களை சேமிப்புடன் பெறுங்கள்",
    color: "from-red-500 to-rose-600",
    border: "border-red-400",
    badge: "சேமிப்பு",
  },
  {
    id: "annual",
    label: "ஆண்டு",
    sublabel: "Annual",
    price: "₹450",
    period: "/ ஆண்டு",
    desc: "12 மாத இதழ்களை சிறந்த சேமிப்புடன் பெறுங்கள்",
    color: "from-purple-600 to-violet-700",
    border: "border-purple-400",
    badge: "சிறந்தது",
  },
];

const DELIVERY = [
  { id: "post", label: "தபால் (Post)", icon: "📮" },
  { id: "digital", label: "டிஜிட்டல் (Digital / PDF)", icon: "📱" },
  { id: "both", label: "இரண்டும் (Both)", icon: "📦" },
];

export default function MaadhaIdhalSandha() {
  const [selectedPlan, setSelectedPlan] = useState("monthly");
  const [selectedDelivery, setSelectedDelivery] = useState("digital");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    state: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError("பெயர், மின்னஞ்சல் மற்றும் தொலைபேசி எண் கட்டாயம் தேவை.");
      return;
    }
    if (selectedDelivery !== "digital" && !form.address.trim()) {
      setError("தபால் வழி சந்தா பெற முகவரி கட்டாயம் தேவை.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/sandha`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...form,
          plan: selectedPlan,
          delivery: selectedDelivery,
        }),
      });
      if (res.ok) {
        setSuccess(true);
      } else {
        const data = await res.json().catch(() => ({}));
        const errs = data.errors
          ? Object.values(data.errors).flat().join(", ")
          : data.message || "சமர்ப்பிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.";
        setError(errs);
      }
    } catch {
      // If backend endpoint doesn't exist yet, show a friendly message
      setError("சேவையகம் கிடைக்கவில்லை. விரைவில் சந்தா சேவை தொடங்கப்படும்.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-amber-950 to-red-950 flex items-center justify-center px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-2xl"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-3">நன்றி!</h2>
          <p className="text-slate-600 mb-2">உங்கள் சந்தா கோரிக்கை பெறப்பட்டது.</p>
          <p className="text-slate-500 text-sm mb-8">விரைவில் எங்கள் அணி உங்களை தொடர்பு கொள்ளும்.</p>
          <button
            onClick={() => { setSuccess(false); setForm({ name: "", email: "", phone: "", address: "", city: "", pincode: "", state: "" }); }}
            className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3 rounded-xl transition-colors"
          >
            திரும்பு
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="font-sans overflow-x-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-red-950 to-amber-950 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-500/30 rounded-full px-5 py-2 mb-6">
              <Newspaper className="w-4 h-4 text-red-400" />
              <span className="text-red-300 text-sm font-semibold tracking-wider uppercase">சந்தா</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
              சந்தா <span className="text-amber-400">பெறுங்கள்</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              மாத இதழை நேரடியாக உங்கள் கைகளுக்கு பெறுங்கள் — தபால் அல்லது டிஜிட்டல் வழியில்
            </p>
          </motion.div>
        </div>
      </section>

      {/* Plan Selection */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center gap-3 justify-center mb-3">
              <div className="w-1 h-6 bg-amber-500 rounded-full" />
              <h2 className="text-2xl font-black text-slate-900">சந்தா திட்டம் தேர்ந்தெடுக்கவும்</h2>
              <div className="w-1 h-6 bg-amber-500 rounded-full" />
            </div>
            <p className="text-slate-500">உங்களுக்கு ஏற்ற திட்டத்தை தேர்வு செய்யுங்கள்</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {PLANS.map((plan) => (
              <motion.button
                key={plan.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedPlan(plan.id)}
                className={`relative text-left rounded-2xl p-6 border-2 transition-all duration-200 ${
                  selectedPlan === plan.id
                    ? `bg-gradient-to-br ${plan.color} ${plan.border} text-white shadow-xl shadow-orange-500/20`
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                {plan.badge && (
                  <div className={`absolute -top-3 -right-2 px-3 py-1 rounded-full text-xs font-black shadow-lg ${
                    selectedPlan === plan.id ? "bg-white text-amber-700" : "bg-amber-500 text-white"
                  }`}>
                    {plan.badge}
                  </div>
                )}
                <div className={`text-3xl font-black mb-1 ${selectedPlan === plan.id ? "text-white" : "text-slate-900"}`}>
                  {plan.price}
                  <span className={`text-sm font-semibold ml-1 ${selectedPlan === plan.id ? "text-white/80" : "text-slate-500"}`}>
                    {plan.period}
                  </span>
                </div>
                <div className={`text-lg font-black mb-1 ${selectedPlan === plan.id ? "text-white" : "text-slate-800"}`}>
                  {plan.label}
                </div>
                <div className={`text-xs font-medium mb-3 ${selectedPlan === plan.id ? "text-white/70" : "text-slate-500"}`}>
                  {plan.sublabel}
                </div>
                <p className={`text-sm ${selectedPlan === plan.id ? "text-white/80" : "text-slate-500"}`}>
                  {plan.desc}
                </p>
                {selectedPlan === plan.id && (
                  <div className="absolute top-4 right-4 w-6 h-6 bg-white/30 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </motion.button>
            ))}
          </div>

          {/* Delivery Method */}
          <div className="mb-12">
            <h3 className="text-lg font-black text-slate-900 mb-4 text-center">வழங்கும் முறை</h3>
            <div className="flex flex-wrap gap-4 justify-center">
              {DELIVERY.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setSelectedDelivery(d.id)}
                  className={`flex items-center gap-3 px-6 py-3 rounded-2xl border-2 font-bold text-sm transition-all ${
                    selectedDelivery === d.id
                      ? "border-amber-500 bg-amber-50 text-amber-800"
                      : "border-slate-200 bg-white text-slate-600 hover:border-amber-300"
                  }`}
                >
                  <span className="text-xl">{d.icon}</span>
                  {d.label}
                  {selectedDelivery === d.id && <Check className="w-4 h-4 text-amber-600" />}
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
            <h3 className="text-xl font-black text-slate-900 mb-6">உங்கள் விவரங்கள்</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    <User className="w-4 h-4 inline mr-1.5" />பெயர் *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="உங்கள் பெயர்"
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">
                    <Phone className="w-4 h-4 inline mr-1.5" />தொலைபேசி *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 99999 99999"
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  <Mail className="w-4 h-4 inline mr-1.5" />மின்னஞ்சல் *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                />
              </div>

              {/* Address fields - shown only for post/both */}
              <AnimatePresence>
                {(selectedDelivery === "post" || selectedDelivery === "both") && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden space-y-5"
                  >
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">
                        <MapPin className="w-4 h-4 inline mr-1.5" />முகவரி *
                      </label>
                      <textarea
                        rows={3}
                        value={form.address}
                        onChange={e => setForm({ ...form, address: e.target.value })}
                        placeholder="வீட்டு எண், தெரு, பகுதி..."
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none"
                      />
                    </div>
                    <div className="grid md:grid-cols-3 gap-5">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">நகரம் *</label>
                        <input
                          type="text"
                          value={form.city}
                          onChange={e => setForm({ ...form, city: e.target.value })}
                          placeholder="Chennai"
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">PIN Code</label>
                        <input
                          type="text"
                          value={form.pincode}
                          onChange={e => setForm({ ...form, pincode: e.target.value })}
                          placeholder="600001"
                          maxLength={6}
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">மாநிலம்</label>
                        <input
                          type="text"
                          value={form.state}
                          onChange={e => setForm({ ...form, state: e.target.value })}
                          placeholder="Tamil Nadu"
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm font-medium">
                  {error}
                </div>
              )}

              {/* Summary */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <h4 className="font-black text-slate-900 mb-3">சந்தா சுருக்கம்</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">திட்டம்</span>
                    <span className="font-bold text-slate-800">{PLANS.find(p => p.id === selectedPlan)?.label} ({PLANS.find(p => p.id === selectedPlan)?.sublabel})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">வழங்கும் முறை</span>
                    <span className="font-bold text-slate-800">{DELIVERY.find(d => d.id === selectedDelivery)?.label}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-100">
                    <span className="font-bold text-slate-900">தொகை</span>
                    <span className="font-black text-amber-600 text-base">{PLANS.find(p => p.id === selectedPlan)?.price}</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black px-8 py-4 rounded-2xl shadow-xl shadow-amber-500/30 transition-all disabled:opacity-60 text-lg"
              >
                {submitting ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> சமர்ப்பிக்கிறது...</>
                ) : (
                  <><Send className="w-5 h-5" /> சந்தா கோரிக்கை அனுப்பு</>
                )}
              </button>
              <p className="text-center text-xs text-slate-400">
                உங்கள் கோரிக்கை பெறப்பட்ட பிறகு, எங்கள் அணி உங்களை தொடர்பு கொண்டு கட்டணம் பெறும்.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Why Subscribe */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-black text-slate-900">ஏன் சந்தா பெற வேண்டும்?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "📰", title: "தொடர்ந்து புதுப்பிப்பு", desc: "ஒவ்வொரு மாதமும் புதிய இதழை நேரடியாக பெறுங்கள்" },
              { icon: "💰", title: "சேமிப்பு", desc: "ஆண்டு சந்தா மூலம் கணிசமான தொகையை மிச்சப்படுத்துங்கள்" },
              { icon: "🌟", title: "சிறப்பு உள்ளடக்கம்", desc: "சந்தாதாரர்களுக்கு மட்டுமான சிறப்பு கட்டுரைகள் மற்றும் தகவல்கள்" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-black text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
