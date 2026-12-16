import { motion } from "framer-motion";
import {
  Target, Rocket, BookOpen, Award, Users, Mic2,
  Newspaper, Heart, Languages, ShieldCheck, PenTool,
  Lightbulb, Sparkles, Quote
} from "lucide-react";

export default function IlakkiyaAbout() {
  const activities = [
    { title: "கவிதை, கட்டுரை, உரை போட்டிகள்", icon: <PenTool className="w-6 h-6" />, desc: "மாணவர்களின் எழுத்தாற்றலை வெளிக்கொணரும் போட்டிகள்", img: "/assets/images/ilakiyaamaipu/kavithai-katturai.png" },
    { title: "இலக்கிய விருது வழங்கும் விழாக்கள்", icon: <Award className="w-6 h-6" />, desc: "திறமையான படைப்பாளிகளுக்கு உரிய அங்கீகாரம்", img: "/assets/images/ilakiyaamaipu/ilakiyavirudhu.png" },
    { title: "புத்தக வெளியீடுகள்", icon: <BookOpen className="w-6 h-6" />, desc: "புதிய இலக்கியப் படைப்புகளை மக்களிடம் கொண்டு சேர்த்தல்", img: "/assets/images/ilakiyaamaipu/puthagaveliyetu.png" },
    { title: "மாத இதழ் வெளியீடு", icon: <Newspaper className="w-6 h-6" />, desc: "இலக்கியச் செய்திகள் மற்றும் படைப்புகளுக்கான களம்", img: "/assets/images/ilakiyaamaipu/maadha-idhal.png" },
    { title: "இலக்கிய கருத்தரங்குகள்", icon: <Mic2 className="w-6 h-6" />, desc: "அறிஞர்களின் ஆழமான விவாதங்கள் மற்றும் உரைகள்", img: "/assets/images/ilakiyaamaipu/ilakiyakaruthugal.png" },
    { title: "சமூக சேவை நிகழ்ச்சிகள்", icon: <Heart className="w-6 h-6" />, desc: "மொழியோடு இணைந்து மனிதத்தையும் வளர்த்தல்", img: "/assets/images/ilakiyaamaipu/samuga.png" },
  ];

  return (
    <div className="bg-white overflow-hidden">

      {/* ── Section 1: Hero & About ── */}
      <section className="relative py-24 px-6 bg-[#fdfaf5]">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-100/50 via-transparent to-transparent opacity-50" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="h-px w-8 bg-amber-600"></span>
                <span className="text-amber-700 font-bold uppercase tracking-[0.2em] text-[10px]">எங்களைப் பற்றி</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1] mb-8">
                தமிழை <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-amber-500">வாழ்வாக்குவோம்</span> —<br />
                <span className="text-2xl md:text-3xl font-medium text-slate-600 mt-4 block">தலைமுறைக்கு எடுத்துச் செல்வோம்</span>
              </h1>

              <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                <p>
                  தமிழ் அந்தாதி இலக்கிய அமைப்பு என்பது தமிழ் மொழி, இலக்கியம் மற்றும் பண்பாட்டை பாதுகாக்கவும், வளர்க்கவும் உருவாக்கப்பட்ட ஒரு சமூக மற்றும் இலக்கிய இயக்கமாகும்.
                </p>
                <div className="flex items-start gap-4 py-4 px-6 bg-white rounded-2xl border-l-4 border-amber-500 shadow-sm italic text-slate-600">
                  <Sparkles className="w-6 h-6 text-amber-500 flex-shrink-0" />
                  <p>இது தமிழின் பெருமையை உலகமெங்கும் பரப்பும் நோக்கத்துடன் செயல்படுகிறது. இளைஞர்கள் மத்தியில் தமிழ் பற்றும், இலக்கிய ஆர்வமும் வளர்க்கும் பணியை மேற்கொண்டு வருகிறது.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block"
            >
              <div className="aspect-[4/5] rounded-[40px] overflow-hidden bg-slate-200 border-8 border-white shadow-2xl">
                <img
                  src="/assets/images/ilakiyamaipu_about.jpg"
                  className="w-full h-full object-cover"
                  alt="Tamil Literature"
                />
              </div>
              {/* Floating Stat */}
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl border border-slate-50">
                <p className="text-4xl font-black text-amber-600 mb-1">10+</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ஆண்டுகள் சமூகப் பணி</p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Section 2: Vision & Mission ── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group p-10 rounded-[40px] bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden"
            >
              <Target className="w-20 h-20 absolute -top-4 -right-4 text-white/5 group-hover:scale-110 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center mb-8 shadow-lg shadow-amber-500/20">
                  <Lightbulb className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-black mb-6">எங்கள் நோக்கம் <span className="text-amber-500 block text-xs uppercase tracking-widest mt-2">Our Vision</span></h3>
                <ul className="space-y-4 text-slate-300 text-base leading-relaxed">
                  <li className="flex gap-3"><Languages className="w-5 h-5 text-amber-500 flex-shrink-0" /> தமிழ் மொழியை உலகளவில் உயர்ந்த இடத்திற்கு கொண்டு செல்லுதல்</li>
                  <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-amber-500 flex-shrink-0" /> தமிழ் இலக்கியத்தின் செல்வங்களை அடுத்த தலைமுறைக்கு பாதுகாப்பாக கொண்டு சேர்த்தல்</li>
                </ul>
              </div>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group p-10 rounded-[40px] bg-amber-50 border border-amber-100 relative overflow-hidden"
            >
              <Rocket className="w-20 h-20 absolute -top-4 -right-4 text-amber-200/50 group-hover:scale-110 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center mb-8 shadow-lg shadow-slate-900/10">
                  <Rocket className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-6">எங்கள் பணி <span className="text-amber-700 block text-xs uppercase tracking-widest mt-2">Our Mission</span></h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-slate-600 text-sm font-medium">
                  {["தமிழ் இலக்கிய விழிப்புணர்வு", "இளைஞர்களை தமிழ் படிப்பில் ஈடுபடுத்தல்", "பாரம்பரிய கலாச்சார பாதுகாப்பு", "புதிய எழுத்தாளர்களை உருவாக்குதல்"].map(p => (
                    <li key={p} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Section 3: Activities Grid ── */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-700 mb-4 px-4 py-1.5 bg-amber-100 rounded-full inline-block">Our Activities</h2>
            <h3 className="text-4xl font-black text-slate-900">எங்கள் செயல்பாடுகள்</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((act, i) => (
              <motion.div
                key={act.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-[32px] border border-slate-100 hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-900/5 transition-all duration-500 overflow-hidden"
              >
                <div className="w-full h-48 bg-slate-100 relative overflow-hidden">
                  <img src={act.img} alt={act.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center shadow-lg">
                    <div className="text-amber-700">
                      {act.icon}
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <h4 className="text-xl font-black text-slate-900 leading-tight mb-3 group-hover:text-amber-800 transition-colors">
                    {act.title}
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {act.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 4: Premium Quote ── */}
      <section className="py-32 px-6 bg-white relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Quote className="w-16 h-16 text-amber-100 absolute -top-8 left-1/2 -translate-x-1/2 -z-10" />
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-10 leading-tight">
            “தமிழ் என்பது மொழி மட்டுமல்ல,<br />
            அது <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-800 italic underline decoration-amber-200 decoration-8 underline-offset-8">நம் அடையாளம்</span>”
          </h2>
          <p className="text-slate-500 text-lg mb-12 max-w-2xl mx-auto">
            தமிழ் அந்தாதி இலக்கிய அமைப்புடன் இணைந்து தமிழின் வளர்ச்சிக்கு உங்கள் பங்களிப்பை வழங்குங்கள்.
          </p>
          <div className="inline-block px-10 py-5 bg-slate-900 text-white rounded-full font-black text-sm uppercase tracking-widest hover:bg-amber-600 hover:shadow-2xl hover:shadow-amber-600/20 transition-all cursor-pointer">
            எங்களுடன் இணையுங்கள்
          </div>
        </div>
      </section>

      {/* ── Footer Stats/Tagline ── */}
      <section className="py-12 px-6 border-t border-slate-100 bg-[#fdfaf5]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4 text-slate-400">
            <Users className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-widest">தமிழ் அந்தாதி – மொழியை உயர்த்தி, மனிதத்தை வளர்க்கும் அமைப்பு</span>
          </div>
          <div className="h-px bg-slate-100 flex-1 hidden md:block mx-10"></div>
          <div className="text-[10px] font-black text-amber-700 tracking-[0.2em] uppercase">
            Imperative Heritage Since 2014
          </div>
        </div>
      </section>

    </div>
  );
}
