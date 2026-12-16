import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Images, ZoomIn } from "lucide-react";

const CATS = ["அனைத்தும்", "நிகழ்வுகள்", "ஓவியம்", "நடனம்", "பட்டறை"];

const gallery = [
  { id: 1, cat: "நிகழ்வுகள்", title: "கர்நாடக இசை மேடை", sub: "Chennai, 2024", img: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?q=80&w=600&auto=format&fit=crop" },
  { id: 2, cat: "நடனம்",     title: "பரதநாட்டியம் விழா", sub: "Coimbatore, 2024", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop" },
  { id: 3, cat: "ஓவியம்",   title: "தஞ்சை ஓவியக் கண்காட்சி", sub: "Thanjavur, 2025", img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=600&auto=format&fit=crop" },
  { id: 4, cat: "பட்டறை",   title: "கோலம் பட்டறை", sub: "Trichy, 2025", img: "https://images.unsplash.com/photo-1607827448299-a099b845f076?q=80&w=600&auto=format&fit=crop" },
  { id: 5, cat: "நிகழ்வுகள்", title: "தெருக்கூத்து திருவிழா", sub: "Madurai, 2024", img: "https://images.unsplash.com/photo-1481307222021-cbc47f45d963?q=80&w=600&auto=format&fit=crop" },
  { id: 6, cat: "நிகழ்வுகள்", title: "நாட்டுப்புற இசை", sub: "Villupuram, 2024", img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=600&auto=format&fit=crop" },
  { id: 7, cat: "ஓவியம்",   title: "நவீன தமிழ் ஓவியம்", sub: "Pondicherry, 2025", img: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?q=80&w=600&auto=format&fit=crop" },
  { id: 8, cat: "பட்டறை",   title: "சிற்பக் கலை பட்டறை", sub: "Thanjavur, 2024", img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=600&auto=format&fit=crop" },
  { id: 9, cat: "நடனம்",    title: "கும்மி நடனம்", sub: "Villupuram, 2025", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop" },
];

export default function KalaiGallery() {
  const [cat, setCat] = useState("அனைத்தும்");
  const [selected, setSelected] = useState(null);

  const filtered = cat === "அனைத்தும்" ? gallery : gallery.filter((g) => g.cat === cat);

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-24">

      {/* Header */}
      <div className="relative bg-gradient-to-r from-[#581c87] to-[#3b0764] py-16 mb-12">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1547036967-23d11aacaee0?q=80&w=2069&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 flex items-center gap-4">
          <Images className="w-8 h-8 text-violet-300" />
          <div>
            <p className="text-violet-300 text-xs font-black tracking-[0.2em] uppercase mb-1">படக்காட்சி</p>
            <h1 className="text-4xl md:text-5xl font-black text-white">கலை படக்காட்சி</h1>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Filter chips */}
        <div className="flex items-center gap-2 flex-wrap mb-8">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                cat === c
                  ? "bg-[#581c87] text-white border-[#581c87] shadow"
                  : "bg-white text-slate-600 border-slate-200 hover:border-violet-300"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Masonry-style grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={cat}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.07 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelected(item)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
                style={{ aspectRatio: idx % 3 === 1 ? "4/5" : "4/3" }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Zoom icon */}
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md">
                  <ZoomIn className="w-4 h-4 text-slate-700" />
                </div>

                {/* Info on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-black text-sm leading-tight">{item.title}</p>
                  <p className="text-white/70 text-xs mt-0.5">{item.sub}</p>
                </div>

                {/* Category badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-black bg-[#581c87] text-white shadow">
                  {item.cat}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src={selected.img}
                alt={selected.title}
                className="w-full object-cover max-h-[80vh]"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-black text-xl">{selected.title}</p>
                <p className="text-white/60 text-sm mt-0.5">{selected.sub}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 transition-colors backdrop-blur-sm"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
