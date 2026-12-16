import { motion } from "framer-motion";
import { BookOpen, Users, Award, Globe, Heart, Feather } from "lucide-react";

export default function PadhipagamAbout() {
  const milestones = [
    { year: "2018", event: "தமிழ் அந்தாதி பதிப்பகம் நிறுவப்பட்டது" },
    { year: "2019", event: "முதல் 50 நூல்கள் வெளியிடப்பட்டன" },
    { year: "2021", event: "100+ ஆசிரியர்களோடு கூட்டு" },
    { year: "2023", event: "500+ நூல்கள் — தமிழகம் முழுவதும் விநியோகம்" },
    { year: "2024", event: "ஆன்லைன் விற்பனை தளம் தொடங்கியது" },
  ];

  const values = [
    { icon: <BookOpen />, title: "தரமான நூல்கள்", desc: "உயர்தரமான தமிழ் இலக்கியப் படைப்புகளை மட்டுமே வெளியிடுகிறோம்." },
    { icon: <Users />, title: "ஆசிரியர் ஆதரவு", desc: "புதிய மற்றும் அனுபவம் வாய்ந்த ஆசிரியர்களுக்கு சரியான தளத்தை வழங்குகிறோம்." },
    { icon: <Globe />, title: "உலகளாவிய விநியோகம்", desc: "தமிழகம் மட்டுமல்ல, உலகெங்கும் தமிழ் நூல்களை கொண்டு சேர்க்கிறோம்." },
    { icon: <Heart />, title: "மொழி காதல்", desc: "தமிழ் மொழியின் மீதான ஆழமான அன்பே எங்கள் நடைமுறையின் அடிப்படை." },
  ];

  return (
    <section className="min-h-screen bg-[#f0fdf4] pt-28 pb-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="flex justify-center mb-4"><div className="w-20 h-1 bg-green-600 rounded-full" /></div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6">
            எங்களை பற்றி
          </h1>
          <p className="text-slate-500 text-lg max-w-3xl mx-auto leading-relaxed">
            தமிழ் அந்தாதி பதிப்பகம், தமிழ் மொழியின் இலக்கியச் செழிப்பை பாதுகாத்து வளர்க்கும் 
            நோக்கத்தில் நிறுவப்பட்ட ஒரு அர்ப்பணிப்பான வெளியீட்டு நிறுவனம்.
          </p>
        </motion.div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 h-full w-1.5 bg-green-500 rounded-r-full" />
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-700 mb-6 ml-4">
                {v.icon}
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3 ml-4">{v.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed ml-4">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-3xl p-10 border border-slate-100 shadow-sm mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Feather className="w-5 h-5 text-green-600" />
            <h2 className="text-2xl font-black text-slate-900">எங்கள் பயணம்</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-green-100" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-6 pl-4"
                >
                  <div className="relative z-10 w-8 h-8 bg-green-100 border-2 border-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2.5 h-2.5 bg-green-600 rounded-full" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-green-600 uppercase tracking-widest">{m.year}</span>
                    <p className="text-slate-800 font-bold mt-1">{m.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { num: "500+", label: "நூல்கள்" },
            { num: "100+", label: "ஆசிரியர்கள்" },
            { num: "50+", label: "விருதுகள்" },
            { num: "10K+", label: "வாசகர்கள்" },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 text-center border border-slate-100 shadow-sm"
            >
              <p className="text-4xl font-black text-green-700 mb-2">{s.num}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
