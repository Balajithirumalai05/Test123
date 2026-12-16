import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";

const artForms = [
  {
    id: 1,
    tamil: "கர்நாடக இசை",
    english: "Carnatic Music",
    color: "#7c3aed",
    bg: "#f5f3ff",
    img: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?q=80&w=600&auto=format&fit=crop",
    desc: "தமிழ் மரபிசையின் மூல வேர். ராகம், தாளம், பண் என்று ஆழமான கட்டமைப்பு கொண்ட இசை முறை.",
    details: "கர்நாடக இசை இந்திய தென்னிசையின் முக்கிய பிரிவாகும். தியாகராஜர், முத்துசாமி தீட்சிதர், சியாமா சாஸ்திரி ஆகிய மும்மூர்த்திகள் இந்த இசையை செழுமைப்படுத்தினர். ஆயிரக்கணக்கான ஆண்டுகால பாரம்பரியத்தை கொண்டது.",
    tags: ["ராகம்", "தாளம்", "பண்"],
  },
  {
    id: 2,
    tamil: "பரதநாட்டியம்",
    english: "Bharatanatyam",
    color: "#db2777",
    bg: "#fdf2f8",
    img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop",
    desc: "தமிழகத்தின் பாரம்பரிய சாஸ்திரிய நடனம். சிதம்பரம் நடராஜர் கோயிலில் வேர்கள் கொண்டது.",
    details: "பரதநாட்டியம் தமிழ்நாட்டின் ஒரு செம்மொழி நடன வகையாகும். நவரசங்களை கை, கண், முகம் மற்றும் உடல் அசைவுகள் மூலம் வெளிப்படுத்தும் கலை. ருக்மிணி தேவி அருண்டேல் இந்த கலையை உலகிற்கு அறிமுகப்படுத்தினார்.",
    tags: ["நவரசம்", "அபிநயம்", "நட்டுவாங்கம்"],
  },
  {
    id: 3,
    tamil: "தெருக்கூத்து",
    english: "Therukoothu",
    color: "#ea580c",
    bg: "#fff7ed",
    img: "https://images.unsplash.com/photo-1481307222021-cbc47f45d963?q=80&w=600&auto=format&fit=crop",
    desc: "தமிழகத்தின் பாரம்பரிய வீதி நாடக கலை. இரவு முழுவதும் நடக்கும் கதைச் சொல்லும் நாடகம்.",
    details: "தெருக்கூத்து என்பது தமிழகத்தில் கிராமங்களில் கோயில் திருவிழாக்களில் நடத்தப்படும் நாட்டார் நாடக வகையாகும். மகாபாரதம், இராமாயணம் கதைகள் வண்ணமயமான உடையுடன் நாடகீயமாக நடிக்கப்படும்.",
    tags: ["நாட்டார் கலை", "திருவிழா", "வீதி நாடகம்"],
  },
  {
    id: 4,
    tamil: "தஞ்சை ஓவியம்",
    english: "Tanjore Painting",
    color: "#d97706",
    bg: "#fffbeb",
    img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=600&auto=format&fit=crop",
    desc: "தங்க முலாம் பூசிய, நவரத்தின கற்கள் பதித்த தனித்துவமான தமிழக ஓவியக் கலை.",
    details: "தஞ்சை ஓவியம் தஞ்சாவூர் மாவட்டத்தில் தோன்றிய ஒரு தனித்துவமான ஓவியக் கலை வகையாகும். தங்கத் தகட்டு வேலைப்பாடு, நவரத்தினக் கற்கள் மற்றும் ஒளிரும் நிறங்களால் அழகுறுத்தப்படும்.",
    tags: ["தங்க வேலை", "நவரத்தினம்", "ஒளிரும் நிறங்கள்"],
  },
  {
    id: 5,
    tamil: "கோலம்",
    english: "Kolam Art",
    color: "#059669",
    bg: "#f0fdf4",
    img: "https://images.unsplash.com/photo-1607827448299-a099b845f076?q=80&w=600&auto=format&fit=crop",
    desc: "தமிழ் பெண்களின் கை வண்ணம். புள்ளிகளை இணைத்து வரையும் கணித நுட்பம் நிறைந்த கலை.",
    details: "கோலம் என்பது தமிழ்நாட்டில் வீட்டு வாசலில் வரையப்படும் ஒரு அலங்கார வடிவமாகும். அரிசி மாவு அல்லது வெள்ளை நிற பொடியால் வரையப்படும். மார்கழி மாதத்தில் பெரிய கோலங்கள் போடுவது வழக்கம்.",
    tags: ["புள்ளி கோலம்", "அரிசி மாவு", "மார்கழி"],
  },
  {
    id: 6,
    tamil: "நாட்டுப்புற இசை",
    english: "Folk Music",
    color: "#2563eb",
    bg: "#eff6ff",
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=600&auto=format&fit=crop",
    desc: "தமிழகத்தின் நாட்டுப்புற இசை மரபு — ஒயிலாட்டம், கும்மி, கரகாட்டம் ஆகியவை.",
    details: "தமிழ் நாட்டுப்புற இசை என்பது கிராம மக்களின் வாழ்வியலை பிரதிபலிக்கும் இசை வகையாகும். ஒயிலாட்டம், கும்மி, கரகாட்டம், புலவர் கீர்த்தனம் என பல வகைகள் உண்டு.",
    tags: ["கும்மி", "ஒயிலாட்டம்", "கரகாட்டம்"],
  },
  {
    id: 7,
    tamil: "சிற்பக் கலை",
    english: "Temple Sculpture",
    color: "#9333ea",
    bg: "#fdf4ff",
    img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=600&auto=format&fit=crop",
    desc: "தமிழக கோயில்களை அலங்கரிக்கும் அற்புதமான கல் மற்றும் வெண்கலச் சிற்பங்கள்.",
    details: "தமிழக சிற்பக் கலை உலகிலேயே சிறப்பானது. பல்லவர், சோழர், விஜயநகர கால சிற்பங்கள் வரலாற்று முக்கியத்துவம் வாய்ந்தவை. நடராஜர் சிற்பம் உலகின் சிறந்த சிற்பங்களில் ஒன்றாக கருதப்படுகிறது.",
    tags: ["சோழர் கலை", "நடராஜர்", "கல் சிற்பம்"],
  },
  {
    id: 8,
    tamil: "தமிழ் நாட்டியம்",
    english: "Tamil Folk Dance",
    color: "#be185d",
    bg: "#fdf2f8",
    img: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?q=80&w=600&auto=format&fit=crop",
    desc: "கிராமங்களில் பண்டிகை நாட்களில் நடக்கும் உற்சாக நாட்டார் நடன வகைகள்.",
    details: "தமிழ் நாட்டுப்புற நடனங்கள் கிராம வாழ்வின் ஒரு அங்கமாகும். பொங்கல், தீபாவளி, திருவிழா நேரங்களில் இந்த நடனங்கள் நடைபெறும். கரகம், கோலாட்டம், பொய்க்கால் குதிரை போன்றவை பிரசித்தமானவை.",
    tags: ["கரகம்", "கோலாட்டம்", "பண்டிகை"],
  },
];

export default function KalaiArtForms() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-24">

      {/* Header */}
      <div className="relative bg-gradient-to-r from-[#581c87] to-[#4c1d95] py-16 mb-16">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=1974&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
          <p className="text-violet-300 text-xs font-black tracking-[0.2em] uppercase mb-3">கலை வகைகள்</p>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">தமிழ் கலை வகைகள்</h1>
          <p className="text-violet-200 text-lg max-w-2xl">
            ஆயிரக்கணக்கான ஆண்டுகள் பாரம்பரியம் கொண்ட தமிழ் கலை வகைகளை அறிந்து கொள்ளுங்கள்.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artForms.map((art, idx) => (
            <motion.div
              key={art.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelected(art)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl border border-slate-100 cursor-pointer group transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={art.img}
                  alt={art.tamil}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-white font-black text-base leading-tight">{art.tamil}</p>
                  <p className="text-white/70 text-xs">{art.english}</p>
                </div>
                <div
                  className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: art.color }}
                >
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </div>
              </div>

              {/* Body */}
              <div className="p-4">
                <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-3">{art.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {art.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-bold"
                      style={{ background: art.bg, color: art.color }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(15,23,42,0.7)", backdropFilter: "blur(8px)" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden"
            >
              <div className="relative h-56">
                <img src={selected.img} alt={selected.tamil} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-6 right-12">
                  <p className="text-white font-black text-2xl">{selected.tamil}</p>
                  <p className="text-white/70 text-sm">{selected.english}</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 transition-colors backdrop-blur-sm"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
              <div className="p-6">
                <p className="text-slate-600 leading-relaxed text-base mb-5">{selected.details}</p>
                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{ background: selected.bg, color: selected.color }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
