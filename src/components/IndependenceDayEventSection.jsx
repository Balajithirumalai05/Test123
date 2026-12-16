import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Phone, MapPin, Building, Calendar, Clock, Award, Sparkles, Send, GraduationCap, CheckCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function IndependenceDayEventSection({ compact = false }) {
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

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.ageClass || !formData.schoolName || !formData.cityDistrict) {
      alert("தயவுசெய்து தேவையான அனைத்து விவரங்களையும் நிரப்பவும்.");
      return;
    }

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

    setSubmitted(true);

    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 500);
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white relative overflow-hidden my-8 rounded-3xl shadow-2xl border border-amber-500/20 max-w-7xl mx-auto">
      {/* Glow background effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Tricolor top border bar */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 via-white to-green-600" />

      <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Event Poster Details */}
        <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/20 border border-orange-400/40 text-orange-300 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>சுதந்திர தின சிறப்பு – 2026</span>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-3">
            <img
              src="/assets/images/logo_1.png"
              alt="Tamil Andhadhi Logo"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-lg"
            />
            <div className="text-left">
              <span className="text-xs font-semibold text-slate-300 block">தமிழ் அந்தாதி</span>
              <span className="text-[10px] text-amber-300 italic">ஓதாமல் ஒருநாளும் இருக்க வேண்டாம்</span>
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-amber-300 tracking-tight leading-tight">
            சுதந்திர தின ஓவியப் போட்டி – 2026
          </h2>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            <p className="text-sm sm:text-base font-bold text-emerald-300 italic">
              "சுதந்திரத்தின் வண்ணங்கள் – என் இந்தியா, என் பெருமை"
            </p>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              சுதந்திரம், தியாகம், ஒற்றுமை, முன்னேற்றம், பசுமை, பண்பாடு, எதிர்கால இந்தியா... உங்கள் கற்பனையை வண்ணங்களால் வரையுங்கள்!
            </p>
          </div>

          {/* Key Info Cards */}
          <div className="grid grid-cols-3 gap-2 text-center pt-2">
            <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center justify-center gap-1 text-orange-400 text-xs font-bold">
                <Clock className="w-3.5 h-3.5" /> நேரம்
              </div>
              <p className="text-[11px] text-slate-200 mt-1 font-medium">பின்னர் அறிவிக்கப்படும்</p>
            </div>

            <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center justify-center gap-1 text-amber-400 text-xs font-bold">
                <Calendar className="w-3.5 h-3.5" /> தேதி
              </div>
              <p className="text-[11px] text-slate-200 mt-1 font-medium">பின்னர் அறிவிக்கப்படும்</p>
            </div>

            <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center justify-center gap-1 text-green-400 text-xs font-bold">
                <MapPin className="w-3.5 h-3.5" /> இடம்
              </div>
              <p className="text-[11px] text-slate-200 mt-1 font-medium">பின்னர் அறிவிக்கப்படும்</p>
            </div>
          </div>

          {/* Organizer Info */}
          <div className="pt-2 flex items-center justify-center lg:justify-start gap-2 text-xs text-slate-400">
            <span>தமிழ் அந்தாதி நிறுவனர் ஒருங்கிணைப்பாளர்: <strong className="text-amber-200">சிவா இஸ்ரவேல்</strong></span>
          </div>
        </div>

        {/* Right Column: Registration Form Card */}
        <div className="lg:col-span-7">
          <div className="bg-white text-slate-900 rounded-2xl p-5 sm:p-7 shadow-2xl border border-amber-200">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Award className="w-5 h-5 text-orange-600" />
                  போட்டி முன்பதிவு படிவம்
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Registration for Drawing Competition 2026</p>
              </div>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                இலவச பதிவு
              </span>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-black text-slate-900 mb-1">பதிவு பெறப்பட்டது! 🎉</h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto mb-5 leading-relaxed">
                  உங்கள் பதிவு பெறப்பட்டது. WhatsApp திறந்து +91 9943496744 எண்ணிற்கு செய்தி அனுப்பப்படுகிறது.
                </p>
                <a
                  href={`https://wa.me/919943496744?text=${encodeURIComponent(
                    `🎨 சுதந்திர தின ஓவியப் போட்டி 2026 - பதிவு:\nபெயர்: ${formData.name}\nவயது: ${formData.ageClass}\nதொடர்பு: ${formData.phone}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-2.5 rounded-xl inline-flex items-center justify-center gap-2 text-sm shadow-md"
                >
                  <FaWhatsapp className="w-4 h-4" /> WhatsApp திறந்து செய்தி அனுப்பவும்
                </a>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-orange-500" /> போட்டியாளர் பெயர் *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="முழு பெயர்"
                      value={formData.name}
                      onChange={handleChange("name")}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 focus:bg-white rounded-xl px-3.5 py-2 text-sm outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5 text-amber-500" /> வயது / வகுப்பு *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="எ.கா: 12 வயது / 7ஆம் வகுப்பு"
                      value={formData.ageClass}
                      onChange={handleChange("ageClass")}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 focus:bg-white rounded-xl px-3.5 py-2 text-sm outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" /> பெற்றோர் பெயர்
                    </label>
                    <input
                      type="text"
                      placeholder="பெற்றோர் பெயர்"
                      value={formData.parentName}
                      onChange={handleChange("parentName")}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 focus:bg-white rounded-xl px-3.5 py-2 text-sm outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-green-600" /> வாட்ஸ்அப் எண் *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="9XXXXXXXXX"
                      value={formData.phone}
                      onChange={handleChange("phone")}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 focus:bg-white rounded-xl px-3.5 py-2 text-sm outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <Building className="w-3.5 h-3.5 text-indigo-500" /> பள்ளி / கல்லூரி பெயர் *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="பள்ளி அல்லது கல்லூரி பெயர்"
                    value={formData.schoolName}
                    onChange={handleChange("schoolName")}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 focus:bg-white rounded-xl px-3.5 py-2 text-sm outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-red-500" /> ஊர் / மாவட்டம் *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="எ.கா: சென்னை / மதுரை"
                    value={formData.cityDistrict}
                    onChange={handleChange("cityDistrict")}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 focus:bg-white rounded-xl px-3.5 py-2 text-sm outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    கூடுதல் குறிப்பு (Optional Note)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="வேறு தகவல்கள் தெரிவிக்க விரும்பினால் எழுதவும்..."
                    value={formData.notes}
                    onChange={handleChange("notes")}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 focus:bg-white rounded-xl px-3.5 py-1.5 text-sm outline-none transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-green-600/30 transition-all flex items-center justify-center gap-2 text-sm active:scale-[0.99]"
                >
                  <FaWhatsapp className="w-5 h-5 text-white" />
                  <span>WhatsApp-ல் சமர்ப்பிக்க (+91 9943496744)</span>
                  <Send className="w-4 h-4 ml-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
