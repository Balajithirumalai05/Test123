import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowRight, SlidersHorizontal, Ticket } from "lucide-react";

const CATS = ["அனைத்தும்", "இசை", "நடனம்", "நாடகம்", "ஓவியம்", "நாட்டார் கலை"];

const events = [
  {
    id: 1,
    title: "கர்நாடக இசை மேடை",
    titleEn: "Carnatic Music Evening",
    date: "2025-08-10",
    time: "6:00 PM",
    venue: "Tamil Andhadhi Auditorium, Chennai",
    category: "இசை",
    desc: "சிறந்த கர்நாடக இசை கலைஞர்களால் நடத்தப்படும் ஒரு மாலை இசை விழா. தமிழிசையின் ஆழத்தை உணர வாருங்கள்.",
    img: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?q=80&w=400&auto=format&fit=crop",
    color: "#7c3aed",
    bg: "#f5f3ff",
    status: "upcoming",
  },
  {
    id: 2,
    title: "பரதநாட்டியம் விழா",
    titleEn: "Bharatanatyam Arangetram",
    date: "2025-08-25",
    time: "5:30 PM",
    venue: "Kalai Medai, Coimbatore",
    category: "நடனம்",
    desc: "இளம் கலைஞர்களின் பரதநாட்டியம் அரங்கேற்றம். தமிழ் நடன கலையின் புதிய சந்ததியை வரவேற்போம்.",
    img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=400&auto=format&fit=crop",
    color: "#db2777",
    bg: "#fdf2f8",
    status: "upcoming",
  },
  {
    id: 3,
    title: "தெருக்கூத்து திருவிழா",
    titleEn: "Therukoothu Folk Drama",
    date: "2025-09-05",
    time: "7:00 PM",
    venue: "Open Stage, Madurai",
    category: "நாடகம்",
    desc: "தமிழ் நாட்டு நாடக மரபான தெருக்கூத்தை நேரில் கண்டு களிக்க அழைக்கிறோம்.",
    img: "https://images.unsplash.com/photo-1481307222021-cbc47f45d963?q=80&w=400&auto=format&fit=crop",
    color: "#ea580c",
    bg: "#fff7ed",
    status: "upcoming",
  },
  {
    id: 4,
    title: "தஞ்சை ஓவியக் கண்காட்சி",
    titleEn: "Tanjore Painting Exhibition",
    date: "2025-09-18",
    time: "10:00 AM – 7:00 PM",
    venue: "Tamil Andhadhi Centre, Thanjavur",
    category: "ஓவியம்",
    desc: "தஞ்சை ஓவியக் கலைஞர்களின் 100+ படைப்புகள் கொண்ட மூன்று நாள் கண்காட்சி.",
    img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=400&auto=format&fit=crop",
    color: "#d97706",
    bg: "#fffbeb",
    status: "upcoming",
  },
  {
    id: 5,
    title: "கோலம் போட்டி",
    titleEn: "Kolam Art Competition",
    date: "2025-07-15",
    time: "8:00 AM",
    venue: "Tamil Andhadhi Campus, Trichy",
    category: "நாட்டார் கலை",
    desc: "அனைத்து வயதினருக்கும் திறந்த கோலம் போட்டி. 50+ வெற்றியாளர்கள் தேர்ந்தெடுக்கப்படுவார்கள்.",
    img: "https://images.unsplash.com/photo-1607827448299-a099b845f076?q=80&w=400&auto=format&fit=crop",
    color: "#059669",
    bg: "#f0fdf4",
    status: "past",
  },
  {
    id: 6,
    title: "நாட்டுப்புற இசை உலா",
    titleEn: "Folk Music Night",
    date: "2025-07-28",
    time: "5:00 PM",
    venue: "Folk Arts Stage, Villupuram",
    category: "இசை",
    desc: "தமிழகத்தின் பல்வேறு மாவட்டங்களிலிருந்து வந்த நாட்டுப்புற கலைஞர்களின் இசை விழா.",
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=400&auto=format&fit=crop",
    color: "#2563eb",
    bg: "#eff6ff",
    status: "past",
  },
];

function EventCard({ event, idx }) {
  const d = new Date(event.date);
  const day = d.getDate();
  const month = d.toLocaleString("en", { month: "short" }).toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.09 }}
      className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 overflow-hidden group transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={event.img}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Date badge */}
        <div className="absolute top-4 left-4 text-center rounded-xl overflow-hidden shadow-lg">
          <div className="px-3 py-1 text-white font-black text-xl leading-none" style={{ background: event.color }}>
            {day}
          </div>
          <div className="px-3 py-1 bg-white text-xs font-black text-slate-700 tracking-widest">
            {month}
          </div>
        </div>

        {/* Category */}
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm"
          style={{ background: event.color + "cc", color: "#fff" }}>
          {event.category}
        </div>

        {/* Status */}
        {event.status === "past" && (
          <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full text-xs font-bold bg-black/60 text-white/70 backdrop-blur-sm">
            முடிந்தது
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-black text-slate-900 text-lg mb-1 leading-snug group-hover:text-violet-700 transition-colors">
          {event.title}
        </h3>
        <p className="text-xs text-slate-400 font-semibold mb-3">{event.titleEn}</p>
        <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">{event.desc}</p>

        <div className="flex flex-col gap-1.5 mb-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" /> {event.time}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <MapPin className="w-3.5 h-3.5" /> {event.venue}
          </div>
        </div>

        {event.status === "upcoming" ? (
          <button
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
            style={{ background: event.bg, color: event.color }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = event.color;
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = event.bg;
              e.currentTarget.style.color = event.color;
            }}
          >
            <Ticket className="w-4 h-4" /> பதிவு செய்க
          </button>
        ) : (
          <div className="w-full flex items-center justify-center py-2.5 rounded-xl text-sm font-bold bg-slate-100 text-slate-400">
            நிகழ்வு முடிந்தது
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function KalaiEvents() {
  const [cat, setCat] = useState("அனைத்தும்");
  const [tab, setTab] = useState("upcoming");

  const filtered = events.filter(
    (e) => (cat === "அனைத்தும்" || e.category === cat) && e.status === tab
  );

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-24">
      {/* Header hero strip */}
      <div className="relative bg-gradient-to-r from-[#581c87] to-[#6d28d9] py-16 mb-12">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2074&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
          <p className="text-violet-300 text-xs font-black tracking-[0.2em] uppercase mb-3">
            கலை நிகழ்வுகள்
          </p>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
            வரும் கலை நிகழ்வுகள்
          </h1>
          <p className="text-violet-200 text-lg">
            இசை, நடனம், நாடகம், ஓவியம் — தமிழ் கலை நிகழ்வுகளில் பங்கேற்று மகிழுங்கள்.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          {/* Tabs */}
          <div className="flex gap-1 bg-white rounded-full p-1 border border-slate-200 shadow-sm">
            {["upcoming", "past"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                  tab === t ? "bg-[#581c87] text-white shadow" : "text-slate-500 hover:text-violet-700"
                }`}
              >
                {t === "upcoming" ? "வரும் நிகழ்வுகள்" : "கடந்த நிகழ்வுகள்"}
              </button>
            ))}
          </div>

          {/* Category filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  cat === c
                    ? "bg-[#581c87] text-white border-[#581c87]"
                    : "bg-white text-slate-600 border-slate-200 hover:border-violet-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={cat + tab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((ev, idx) => <EventCard key={ev.id} event={ev} idx={idx} />)}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <p className="text-5xl mb-4">🎭</p>
              <p className="font-bold text-lg text-slate-500">நிகழ்வுகள் எதுவும் இல்லை</p>
              <p className="text-sm text-slate-400 mt-1">வேறு வகை தேர்ந்தெடுக்கவும்</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
