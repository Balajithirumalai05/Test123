import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, Heart, User, Phone, Mail, MapPin, Map } from "lucide-react";
import { API_BASE } from "../utils/api";

export default function AadharikaSupportModal({ isOpen, onClose }) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    district: "",
    state: "",
  });

  const handleChange = (field) => (e) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/aadharika/supporters`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: "", phone: "", email: "", address: "", city: "", district: "", state: "" });
      } else {
        const data = await res.json();
        alert(data?.message || "பதிவு செய்வதில் பிழை ஏற்பட்டது. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.");
      }
    } catch {
      alert("சர்வர் தொடர்பு பிழை. சற்று நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-hidden flex flex-col relative"
          >
            {/* Gradient top bar */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-500 via-amber-400 to-orange-500" />

            {/* Header */}
            <div className="flex justify-between items-center px-6 pt-7 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-red-500 fill-red-400" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-slate-900">இயக்கத்தை ஆதரிக்க</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Support Tamil Andhadhi Movement</p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-10"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2">நன்றி! 🙏</h3>
                  <p className="text-slate-500 text-sm max-w-xs mx-auto leading-relaxed mb-8">
                    ஆதரவிற்கு மிக்க நன்றி! உங்கள் பதிவு வெற்றிகரமாக பெறப்பட்டது. நீங்கள் இந்த இயக்கத்தின் ஒரு முக்கியப் பகுதி.
                  </p>
                  <button
                    onClick={handleClose}
                    className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition"
                  >
                    மூடவும்
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name + Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-slate-400" /> பெயர் *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="உங்கள் முழு பெயர்"
                        value={formData.name}
                        onChange={handleChange("name")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-slate-400" /> தொடர்பு எண் *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="9XXXXXXXXX"
                        value={formData.phone}
                        onChange={handleChange("phone")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-slate-400" /> மின்னஞ்சல் (விருப்பப்பட்டால்)
                    </label>
                    <input
                      type="email"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={handleChange("email")}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition"
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> முகவரி
                    </label>
                    <input
                      type="text"
                      placeholder="வீடு எண், தெரு"
                      value={formData.address}
                      onChange={handleChange("address")}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition"
                    />
                  </div>

                  {/* City + District */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                        <Map className="w-3.5 h-3.5 text-slate-400" /> ஊர் / நகரம்
                      </label>
                      <input
                        type="text"
                        placeholder="நகரம்"
                        value={formData.city}
                        onChange={handleChange("city")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">மாவட்டம்</label>
                      <input
                        type="text"
                        placeholder="மாவட்டம்"
                        value={formData.district}
                        onChange={handleChange("district")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition"
                      />
                    </div>
                  </div>

                  {/* State */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">மாநிலம்</label>
                    <input
                      type="text"
                      placeholder="மாநிலம்"
                      value={formData.state}
                      onChange={handleChange("state")}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-3.5 rounded-xl font-black text-base transition-all shadow-lg shadow-red-600/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Heart className="w-5 h-5 fill-white" />
                    {submitting ? "பதிவாகிறது..." : "ஆதரவை பதிவு செய்க"}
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
