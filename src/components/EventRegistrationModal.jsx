import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, User, Phone, MapPin, Building, Calendar, Clock, Award, Sparkles, Send, GraduationCap } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function EventRegistrationModal({ forceOpen = false, onCloseCustom }) {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    ageClass: "",
    parentName: "",
    phone: "",
    schoolName: "",
    cityDistrict: "",
    notes: "",
  });

  // Listen for custom event trigger or forceOpen prop
  useEffect(() => {
    const handleOpenEvent = () => setIsOpen(true);
    window.addEventListener("open-event-2026-modal", handleOpenEvent);

    if (forceOpen) {
      setIsOpen(true);
    }

    return () => window.removeEventListener("open-event-2026-modal", handleOpenEvent);
  }, [forceOpen]);

  const handleClose = () => {
    sessionStorage.setItem("has_seen_event_2026_modal", "true");
    setIsOpen(false);
    if (onCloseCustom) onCloseCustom();
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.ageClass || !formData.schoolName || !formData.cityDistrict) {
      alert("தயவுசெய்து தேவையான அனைத்து விவரங்களையும் நிரப்பவும்.");
      return;
    }

    // Construct formatted Tamil WhatsApp Message
    const message =
      `🎨 *சுதந்திர தின ஓவியப் போட்டி - 2026 பதிவு* 🇮🇳
----------------------------------------
👤 *போட்டியாளர் பெயர்:* ${formData.name}
🎂 *வயது / வகுப்பு:* ${formData.ageClass}
👨‍👩‍👦 *பெற்றோர் பெயர்:* ${formData.parentName || "குறிப்பிடப்படவில்லை"}
📱 *வாட்ஸ்அப் எண்:* ${formData.phone}
🏫 *பள்ளி / கல்லூரி / அமைப்பு:* ${formData.schoolName}
📍 *ஊர் / மாவட்டம்:* ${formData.cityDistrict}
${formData.notes ? `📝 *குறிப்பு:* ${formData.notes}\n` : ""}----------------------------------------
_தமிழ் அந்தாதி இணையதளம் (www.tamilandhadhi.com) வழியாக அனுப்பப்பட்டது._`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919943496744?text=${encodedMessage}`;

    // Mark submitted state
    setSubmitted(true);

    // Redirect to WhatsApp after brief pause
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 600);
  };

  return (
    <>
      {/* ── Registration Modal ── */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 overflow-y-auto bg-slate-950/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 25 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-hidden flex flex-col relative border border-amber-200/50"
            >
              {/* Top Patriotic Flag Accent Line */}
              <div className="h-2 w-full bg-gradient-to-r from-orange-500 via-white to-green-600 flex">
                <div className="w-1/3 bg-orange-500 h-full"></div>
                <div className="w-1/3 bg-white h-full"></div>
                <div className="w-1/3 bg-green-600 h-full"></div>
              </div>

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-20 w-9 h-9 bg-black/40 hover:bg-black/70 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-all focus:outline-none"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header Poster Banner */}
              <div className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-5 sm:p-7 overflow-hidden flex-shrink-0">
                {/* Background decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4">
                  {/* Logos */}
                  <div className="flex items-center sm:flex-col flex-shrink-0">
                    <img
                      src="/assets/images/logo_1.png"
                      alt="Tamil Andhadhi Logo"
                      className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-md"
                    />
                  </div>

                  <div className="text-center sm:text-left flex-1">
                    <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold mb-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>சுதந்திர தின சிறப்பு – 2026</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-black text-amber-300 tracking-tight leading-tight">
                      சுதந்திர தின ஓவியப் போட்டி – 2026
                    </h2>

                    <p className="text-xs sm:text-sm font-semibold text-emerald-300 mt-1 italic">
                      "சுதந்திரத்தின் வண்ணங்கள் – என் இந்தியா, என் பெருமை"
                    </p>

                    <p className="text-[11px] sm:text-xs text-slate-300 mt-1.5 leading-relaxed hidden sm:block">
                      சுதந்திரம், தியாகம், ஒற்றுமை, முன்னேற்றம், பசுமை, பண்பாடு, எதிர்கால இந்தியா... உங்கள் கற்பனையை வண்ணங்களால் வரையுங்கள்!
                    </p>
                  </div>
                </div>

                {/* Event Key Info Cards */}
                <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/10 text-center">
                  <div className="bg-white/5 backdrop-blur-sm p-2 rounded-xl border border-white/10">
                    <div className="flex items-center justify-center gap-1 text-orange-400 text-xs font-bold">
                      <Clock className="w-3.5 h-3.5" /> நேரம்
                    </div>
                    <p className="text-[10px] sm:text-xs text-slate-200 mt-0.5 font-medium">பின்னர் அறிவிக்கப்படும்</p>
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm p-2 rounded-xl border border-white/10">
                    <div className="flex items-center justify-center gap-1 text-amber-400 text-xs font-bold">
                      <Calendar className="w-3.5 h-3.5" /> தேதி
                    </div>
                    <p className="text-[10px] sm:text-xs text-slate-200 mt-0.5 font-medium">பின்னர் அறிவிக்கப்படும்</p>
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm p-2 rounded-xl border border-white/10">
                    <div className="flex items-center justify-center gap-1 text-green-400 text-xs font-bold">
                      <MapPin className="w-3.5 h-3.5" /> இடம்
                    </div>
                    <p className="text-[10px] sm:text-xs text-slate-200 mt-0.5 font-medium">பின்னர் அறிவிக்கப்படும்</p>
                  </div>
                </div>
              </div>

              {/* Form Body / Content */}
              <div className="p-5 sm:p-6 overflow-y-auto flex-1 bg-slate-50/50">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 px-4"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-green-200">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>

                    <h3 className="text-2xl font-black text-slate-800 mb-2">
                      வாழ்த்துகள்! 🎉
                    </h3>

                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed mb-6">
                      உங்கள் பதிவு விவரங்கள் பெறப்பட்டது. WhatsApp திறக்கப்படுகிறது... நேரடியாக <span className="font-bold text-slate-800">+91 9943496744</span> எண்ணிற்கு செய்தி அனுப்பப்படும்.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-3">
                      <a
                        href={`https://wa.me/919943496744?text=${encodeURIComponent(
                          `🎨 சுதந்திர தின ஓவியப் போட்டி 2026 - பதிவு:\nபெயர்: ${formData.name}\nவயது: ${formData.ageClass}\nதொடர்பு: ${formData.phone}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 shadow-lg shadow-green-600/30 transition-all"
                      >
                        <FaWhatsapp className="w-5 h-5" /> WhatsApp திறந்து செய்தி அனுப்பவும்
                      </a>

                      <button
                        onClick={handleClose}
                        className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold px-6 py-3 rounded-xl transition"
                      >
                        மூடவும்
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                        <Award className="w-5 h-5 text-orange-600" />
                        போட்டி முன்பதிவு படிவம் (Registration Form)
                      </h3>
                      <span className="text-xs text-orange-600 font-semibold bg-orange-100 px-2.5 py-0.5 rounded-full">
                        இலவச பதிவு
                      </span>
                    </div>

                    {/* Participant Name + Age/Class */}
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-orange-500" />
                          போட்டியாளர் பெயர் (Participant Name) *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="எ.கா: கே. முகிலன்"
                          value={formData.name}
                          onChange={handleChange("name")}
                          className="w-full bg-white border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                          <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
                          வயது / வகுப்பு (Age / Standard) *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="எ.கா: 12 வயது / 7ஆம் வகுப்பு"
                          value={formData.ageClass}
                          onChange={handleChange("ageClass")}
                          className="w-full bg-white border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none transition"
                        />
                      </div>
                    </div>

                    {/* Parent Name + WhatsApp Phone */}
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-slate-400" />
                          பெற்றோர் / பாதுகாவலர் பெயர்
                        </label>
                        <input
                          type="text"
                          placeholder="பெற்றோர் பெயர்"
                          value={formData.parentName}
                          onChange={handleChange("parentName")}
                          className="w-full bg-white border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-green-600" />
                          வாட்ஸ்அப் எண் (WhatsApp No) *
                        </label>
                        <input
                          required
                          type="tel"
                          placeholder="9XXXXXXXXX"
                          value={formData.phone}
                          onChange={handleChange("phone")}
                          className="w-full bg-white border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none transition"
                        />
                      </div>
                    </div>

                    {/* School / Institution Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                        <Building className="w-3.5 h-3.5 text-indigo-500" />
                        பள்ளி / கல்லூரி / அமைப்பு பெயர் (School / College Name) *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="உங்கள் பள்ளி அல்லது கல்லூரியின் பெயர்"
                        value={formData.schoolName}
                        onChange={handleChange("schoolName")}
                        className="w-full bg-white border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none transition"
                      />
                    </div>

                    {/* City / District */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-red-500" />
                        ஊர் / நகரம் / மாவட்டம் (City / District) *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="எ.கா: சென்னை / மதுரை"
                        value={formData.cityDistrict}
                        onChange={handleChange("cityDistrict")}
                        className="w-full bg-white border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none transition"
                      />
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        கூடுதல் தகவல் / குறிப்பு (Optional Note)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="வேறு ஏதேனும் தகவல்கள் தெரிவிக்க விரும்பினால் எழுதவும்..."
                        value={formData.notes}
                        onChange={handleChange("notes")}
                        className="w-full bg-white border border-slate-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 rounded-xl px-3.5 py-2 text-sm text-slate-800 outline-none transition resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center">
                      <button
                        type="submit"
                        className="w-full sm:flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-xl shadow-green-600/30 transition-all flex items-center justify-center gap-2.5 text-base active:scale-[0.99]"
                      >
                        <FaWhatsapp className="w-5 h-5 text-white" />
                        <span>WhatsApp-ல் பதிவு செய்க</span>
                        <Send className="w-4 h-4 ml-1" />
                      </button>

                      <button
                        type="button"
                        onClick={handleClose}
                        className="w-full sm:w-auto px-5 py-3 text-xs font-semibold text-slate-500 hover:text-slate-800 transition text-center"
                      >
                        பிறகு பார்க்கிறேன்
                      </button>
                    </div>

                    {/* Footer Organizer Note */}
                    <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-1 text-center sm:text-left">
                      <span>தமிழ் அந்தாதி நிறுவனர் ஒருங்கிணைப்பாளர்: <strong className="text-slate-700">சிவா இஸ்ரவேல்</strong></span>
                      <span className="flex items-center gap-1 text-green-700 font-semibold">
                        <FaWhatsapp className="w-3.5 h-3.5" /> +91 9943496744
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
