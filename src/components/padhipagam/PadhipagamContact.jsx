import { motion } from "framer-motion";
import { Mail, Phone, MapPin, BookOpen } from "lucide-react";

export default function PadhipagamContact() {
  return (
    <section className="min-h-screen bg-[#f0fdf4] pt-28 pb-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-1 bg-green-600 rounded-full" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6">தொடர்பு கொள்க</h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            நூல் ஆர்டர், வெளியீட்டு கூட்டு, அல்லது ஏதேனும் கேள்விகளுக்கு எங்களை தொடர்பு கொள்ளுங்கள்.
          </p>
        </div>

        <div className="space-y-6">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm"
          >
            <h2 className="text-xl font-black text-slate-900 mb-6">தொடர்பு விவரங்கள்</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: <Phone className="w-5 h-5 text-green-600" />,
                  label: "கைபேசி",
                  value: "+91 99434 96744",
                  href: "tel:+919943496744",
                },
                {
                  icon: <Mail className="w-5 h-5 text-green-600" />,
                  label: "மின்னஞ்சல்",
                  value: "tamilandhadingo@gmail.com",
                  href: "mailto:tamilandhadingo@gmail.com",
                },
                {
                  icon: <MapPin className="w-5 h-5 text-green-600" />,
                  label: "முகவரி",
                  value: "2/38-152, கிருஷ்ணா நகர், திருப்பூர் – 641 666.",
                  href: null,
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="font-bold text-slate-800 text-sm hover:text-green-700 transition-colors break-all">
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-bold text-slate-800 text-sm leading-relaxed">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Book publishing CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-slate-900 p-8 rounded-3xl text-white"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black">உங்கள் நூலை வெளியிடுங்கள்</h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              நீங்கள் ஒரு ஆசிரியரா? உங்கள் படைப்பை எங்களிடம் பகிருங்கள்.
              தமிழ் அந்தாதி பதிப்பகம் உங்கள் கனவை நனவாக்கும்.
            </p>
            <a
              href="mailto:tamilandhadingo@gmail.com"
              className="inline-block text-green-400 font-bold text-sm mt-4 hover:text-green-300 transition-colors"
            >
              tamilandhadingo@gmail.com
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
