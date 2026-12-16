import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  PenTool, Award, BookOpen, Newspaper, 
  Mic2, Heart, Sparkles, Sprout, ArrowRight 
} from "lucide-react";

const programs = [
  {
    icon: <PenTool className="w-6 h-6" />,
    title: "கவிதை, கட்டுரை, உரை போட்டிகள்",
    subtitle: "Competitions",
    desc: "மாணவர்களின் எழுத்தாற்றலை வெளிக்கொணரும் வகையில் மாநில அளவில் கவிதை, கட்டுரை மற்றும் உரைப்போட்டிகளை நடத்துகிறோம்.",
    color: "#92400e",
    bg: "#FFFBEB",
    img: "/assets/images/ilakiyaamaipu/kavithai-katturai.png"
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "இலக்கிய விருது வழங்கும் விழாக்கள்",
    subtitle: "Awards & Recognition",
    desc: "சிறந்த படைப்பாளிகள் மற்றும் சமூக ஆர்வலர்களுக்கு உரிய அங்கீகாரம் அளித்து இலக்கிய விருதுகள் வழங்கப்படுகின்றன.",
    color: "#b45309",
    bg: "#FFFBEB",
    img: "/assets/images/ilakiyaamaipu/ilakiyavirudhu.png"
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "புத்தக வெளியீடுகள்",
    subtitle: "Book Publications",
    desc: "புதிய மற்றும் திறமையான எழுத்தாளர்களின் படைப்புகளை உலகத்தரம் வாய்ந்த முறையில் புத்தகங்களாக வெளியிடுகிறோம்.",
    color: "#065f46",
    bg: "#ECFDF5",
    img: "/assets/images/ilakiyaamaipu/puthagaveliyetu.png"
  },
  {
    icon: <Newspaper className="w-6 h-6" />,
    title: "மாத இதழ் வெளியீடு",
    subtitle: "Monthly Magazine",
    desc: "'தமிழ் அந்தாதி' மாத இதழ் மூலம் சமகால இலக்கிய செய்திகள் மற்றும் படைப்பாளிகளின் ஆக்கங்களை மக்களிடம் கொண்டு செல்கிறோம்.",
    color: "#0369a1",
    bg: "#EFF6FF",
    img: "/assets/images/ilakiyaamaipu/maadha-idhal.png"
  },
  {
    icon: <Mic2 className="w-6 h-6" />,
    title: "இலக்கிய கருத்தரங்குகள்",
    subtitle: "Literary Seminars",
    desc: "ஆழமான இலக்கிய விவாதங்கள், கருத்தரங்குகள் மற்றும் பயிலரங்குகள் மூலம் மொழியறிவை மேம்படுத்துகிறோம்.",
    color: "#7c3aed",
    bg: "#F5F3FF",
    img: "/assets/images/ilakiyaamaipu/ilakiyakaruthugal.png"
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "சமூக சேவை நிகழ்ச்சிகள்",
    subtitle: "Social Service",
    desc: "இலக்கியத்தோடு இணைந்து மக்களின் வாழ்வாதாரம் மற்றும் கல்வி மேம்பாட்டிற்கான சமூக சேவைகளை முன்னெடுக்கிறோம்.",
    color: "#be123c",
    bg: "#FFF1F2",
    img: "/assets/images/ilakiyaamaipu/samuga.png"
  },
];

export default function IlakkiyaPrograms({ limit }) {
  const displayedPrograms = limit ? programs.slice(0, limit) : programs;

  return (
    <section className="bg-white py-24 px-6 relative overflow-hidden">
        {/* Background Decorative Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none select-none">
            <svg width="100%" height="100%">
                <pattern id="dotPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.5" fill="#92400e" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#dotPattern)" />
            </svg>
        </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
              <Sprout className="w-5 h-5 text-amber-600" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-700">எங்கள் செயல்பாடுகள்</span>
              <Sprout className="w-5 h-5 text-amber-600" />
          </div>
          
          <h2 className="text-slate-900 font-black text-4xl md:text-5xl leading-tight mb-6">
            மொழியை உயர்த்தி, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-amber-500">மனிதத்தை வளர்க்கும்</span> பணிகள்
          </h2>
          
          <div className="flex items-center justify-center gap-2">
              <div className="h-px w-10 bg-amber-200" />
              <Sparkles className="w-4 h-4 text-amber-400" />
              <div className="h-px w-10 bg-amber-200" />
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedPrograms.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-[40px] border border-slate-100 hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-900/5 transition-all duration-500 relative flex flex-col overflow-hidden"
            >
              <div className="w-full h-48 relative overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div 
                  className="absolute top-4 left-4 w-12 h-12 rounded-xl backdrop-blur-md flex items-center justify-center shadow-lg bg-white/90"
                  style={{ color: p.color }}
                >
                  {p.icon}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow items-center text-center">
                {/* Tag/Subtitle */}
                <div
                  className="text-[9px] font-black tracking-[0.2em] uppercase mb-4 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 group-hover:bg-white group-hover:border-amber-200 transition-colors"
                  style={{ color: p.color }}
                >
                  {p.subtitle}
                </div>

                {/* Content */}
                <h3 className="text-slate-900 font-black text-xl mb-4 group-hover:text-amber-800 transition-colors">
                  {p.title}
                </h3>
                
                <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">
                  {p.desc}
                </p>

                {/* Subtle Indicator */}
                <div 
                  className="w-1.5 h-1.5 rounded-full group-hover:w-8 transition-all duration-500"
                  style={{ background: p.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {limit && programs.length > limit && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 flex justify-center"
          >
            <Link 
              to="/ilakkiya/programs" 
              className="group flex items-center gap-3 bg-white text-amber-700 px-8 py-4 rounded-full font-bold text-sm shadow-md shadow-amber-900/5 hover:shadow-xl hover:shadow-amber-900/10 hover:bg-amber-50 transition-all border border-amber-100"
            >
              அனைத்து செயல்பாடுகளையும் காண
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </motion.div>
        )}

      </div>
    </section>
  );
}
