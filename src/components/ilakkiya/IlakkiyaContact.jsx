import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Compass } from "lucide-react";

export default function IlakkiyaContact() {
  return (
    <section className="bg-white py-24 px-6 relative overflow-hidden min-h-[80vh]">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/30 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-slate-100/50 rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/3" />

      <div className="max-w-3xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Compass className="w-5 h-5 text-amber-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-700">எங்களை தொடர்புகொள்ள</span>
            <Compass className="w-5 h-5 text-amber-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-4">
            கருத்துக்களை <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-amber-500">பகிர்ந்து கொள்ளுங்கள்</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-lg">
            தமிழ் அந்தாதி இலக்கிய அமைப்புடன் இணைந்து பயணிக்க உங்கள் ஆலோசனைகளும் பங்கேற்பும் தேவை.
          </p>
        </motion.div>

        {/* Contact Info Card — full width */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-slate-900 rounded-[32px] p-10 text-white shadow-2xl shadow-amber-900/10 relative overflow-hidden">
            {/* Decoration */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-amber-600/20 rounded-full blur-2xl" />

            <h3 className="text-2xl font-black mb-10 text-white">தொடர்பு விவரங்கள்</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {/* Address */}
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-amber-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">தலைமை அலுவலகம்</p>
                  <p className="text-slate-200 font-medium leading-relaxed">
                    2/38-152, கிருஷ்ணா நகர்,<br />
                    பொங்குபாளையம் அஞ்சல்,<br />
                    திருப்பூர் – 641 666.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-amber-400">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">தொலைபேசி</p>
                  <a href="tel:+919943496744" className="text-slate-200 font-medium hover:text-amber-400 transition-colors">
                    +91 99434 96744
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-amber-400">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">மின்னஞ்சல்</p>
                  <a href="mailto:tamilandhadingo@gmail.com" className="text-slate-200 font-medium hover:text-amber-400 transition-colors break-all">
                    tamilandhadingo@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-sm text-slate-400 italic">
                "மொழியை உயர்த்தி, மனிதத்தை வளர்ப்போம்"
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
