import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookText, Calendar } from "lucide-react";
import { API_BASE, getAssetUrl } from "../../utils/api";

const getYouTubeEmbedUrl = (url) => {
    if (!url) return '';
    let videoId = '';
    // Enhanced regex to catch standard, shortened, live, and shorts URLs
    const regExp = /^.*(?:youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|live\/|shorts\/)([^#&?]*).*/;
    const match = url.match(regExp);
    if (match && match[1].length === 11) {
        videoId = match[1];
    } else {
        // Fallback for direct IDs or other formats
        const secondRegExp = /(?:v=|\/)([0-9A-Za-z_-]{11}).*/;
        const secondMatch = url.match(secondRegExp);
        if (secondMatch) videoId = secondMatch[1];
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}` : '';
};

export default function IlakkiyaPublications() {
  const [publications, setPublications] = useState([]);
  const [selectedPub, setSelectedPub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeMediaUrl, setActiveMediaUrl] = useState(null);

  useEffect(() => {
    if (selectedPub) {
        setActiveMediaUrl(getAssetUrl(selectedPub.poster));
    }
  }, [selectedPub]);

  useEffect(() => {
    const fetchPublications = async () => {
      try {
        const res = await fetch(`${API_BASE}/publications`, {
            headers: { "Accept": "application/json" }
        });
        const data = await res.json();
        setPublications(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPublications();
  }, []);

  return (
    <section className="bg-white py-16 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
                <BookText className="w-5 h-5 text-amber-600" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-700">நூல் வெளியீடுகள்</span>
                <BookText className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-2 mb-6">
                படைப்புகளின் <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-amber-500">பிரவாகம்</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              எங்கள் இலக்கிய அமைப்பின் மேடையில் அரங்கேறிய காவியங்கள், கவிதைகள் மற்றும் உரைநடை நூல்களின் பெருமிதத் தொகுப்பு.
            </p>
          </motion.div>
        </div>

        {loading ? (
             <div className="flex justify-center p-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-700"></div>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {publications.map((pub, idx) => (
                <motion.div
                key={pub.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                onClick={() => setSelectedPub(pub)}
                className="group bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-amber-900/10 hover:border-amber-200 transition-all duration-500 cursor-pointer flex flex-col"
                >
                <div className="relative h-72 overflow-hidden bg-slate-50 p-4 pb-0">
                    <img 
                    src={getAssetUrl(pub.poster) || "/assets/images/placeholder_poster.png"} 
                    alt={pub.book_name} 
                    className="w-full h-full object-cover rounded-t-[20px] group-hover:scale-105 transition-transform duration-700 shadow-md"
                    />
                    <div className="absolute top-6 right-6 px-4 py-1.5 bg-white/95 backdrop-blur-md rounded-full text-[10px] font-black tracking-widest uppercase text-amber-800 shadow-sm flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        {pub.date}
                    </div>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-4 text-amber-700 font-bold text-[9px] uppercase tracking-[0.2em]">
                        <span>📖 Book Launch</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                        <span>{pub.time}</span>
                    </div>

                    <h3 className="text-2xl font-black text-slate-900 leading-[1.3] mb-4 group-hover:text-amber-700 transition-colors line-clamp-2 h-[3.9rem]">
                        {pub.book_name}
                    </h3>

                    <div className="mb-8 flex-grow">
                        <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">ஆசிரியர்</span>
                            <span className="text-slate-800 text-sm font-bold flex-1">{pub.author}</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                        <div className="flex -space-x-3">
                            {pub.photos && pub.photos.length > 0 && pub.photos.slice(0, 3).map((img, i) => (
                                <img key={i} src={getAssetUrl(img)} className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm bg-slate-100" />
                            ))}
                            {pub.photos && pub.photos.length > 3 && (
                                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 z-10">
                                    +{pub.photos.length - 3}
                                </div>
                            )}
                        </div>
                        <button className="w-10 h-10 rounded-full bg-amber-50 group-hover:bg-amber-600 flex items-center justify-center transition-colors text-amber-700 group-hover:text-white">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </button>
                    </div>
                </div>
                </motion.div>
            ))}
            </div>
        )}

        {/* Detail View Modal */}
        <AnimatePresence>
            {selectedPub && (
                <div className="fixed inset-0 z-[10000] flex items-center justify-center p-2 sm:p-4">
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedPub(null)}
                        className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm" 
                    />
                    
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 100 }}
                        transition={{ type: "spring", damping: 30, stiffness: 400 }}
                        className="relative w-full max-w-6xl bg-white rounded-3xl overflow-hidden h-[85vh] flex flex-col shadow-[0_30px_70px_-10px_rgba(0,0,0,0.3)]"
                    >
                        {/* Simple Close Button */}
                        <button 
                            onClick={() => setSelectedPub(null)}
                            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white flex items-center justify-center text-slate-500 z-[100] transition-colors shadow-sm border border-slate-100"
                        >✕</button>

                        <div className="flex flex-col md:flex-row h-full w-full overflow-hidden">
                            
                            {/* ── Left Side: Fixed Full Cover (Dynamic) ── */}
                            <div className="w-full md:w-1/2 h-[40vh] md:h-full relative overflow-hidden bg-slate-100 flex-shrink-0">
                                <AnimatePresence mode="wait">
                                    <motion.img 
                                        key={activeMediaUrl}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.4 }}
                                        src={activeMediaUrl || "/assets/images/placeholder_poster.png"} 
                                        className="w-full h-full object-cover" 
                                        alt={selectedPub.book_name}
                                    />
                                </AnimatePresence>
                                <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-transparent pointer-events-none" />
                            </div>
                            
                            {/* ── Right Side: Scrollable Details ── */}
                            <div className="w-full md:w-1/2 h-full overflow-y-auto bg-white p-8 md:p-12 lg:p-16 scroll-smooth scrollbar-hide">
                                <div className="max-w-xl mx-auto">
                                    <div className="mb-10">
                                        <span className="text-amber-700 font-bold uppercase tracking-widest text-[10px] mb-3 block">நூல் வெளியீடு</span>
                                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-4">
                                            {selectedPub.book_name}
                                        </h2>
                                        <div className="flex items-center gap-3">
                                            <div className="h-px w-8 bg-amber-500" />
                                            <p className="text-xl font-medium text-slate-500 italic">by {selectedPub.author}</p>
                                        </div>
                                    </div>

                                    {/* Info Grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12 py-8 border-y border-slate-100">
                                        <div className="space-y-6">
                                            <div className="group">
                                                <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-1.5 group-hover:text-amber-600 transition-colors">நிர்வாகிகள்</label>
                                                <p className="text-slate-800 text-sm font-bold">{selectedPub.published_by || "தமிழ் அந்தாதி இலக்கிய அமைப்பு"}</p>
                                            </div>
                                            <div className="group">
                                                <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-1.5 group-hover:text-amber-600 transition-colors">சிறப்பு விருந்தினர்</label>
                                                <p className="text-slate-800 text-sm font-bold">{selectedPub.received_by || "—"}</p>
                                            </div>
                                        </div>
                                        <div className="space-y-6">
                                            <div className="group">
                                                <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-1.5 group-hover:text-amber-600 transition-colors">இடம்</label>
                                                <p className="text-slate-800 text-sm font-bold">{selectedPub.location}</p>
                                            </div>
                                            <div className="group">
                                                <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-1.5 group-hover:text-amber-600 transition-colors">தேதி & நேரம்</label>
                                                <div className="flex items-center gap-2 text-slate-800 text-sm font-bold">
                                                    <span>{selectedPub.date}</span>
                                                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                                    <span>{selectedPub.time}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Introduction */}
                                    <div className="mb-14">
                                        <h4 className="text-[11px] font-black text-slate-900 mb-6 uppercase tracking-[0.25em] flex items-center gap-3">
                                            <span>நூல் அறிமுகம்</span>
                                            <div className="h-px flex-1 bg-slate-100" />
                                        </h4>
                                        <p className="text-slate-700 leading-relaxed text-lg whitespace-pre-wrap">
                                            {selectedPub.introduction}
                                        </p>
                                    </div>

                                    {/* Gallery - Now Horizontal & Interactive */}
                                    {selectedPub.photos && selectedPub.photos.length > 0 && (
                                        <div className="mb-14">
                                            <h4 className="text-[11px] font-black text-slate-900 mb-8 uppercase tracking-[0.25em] flex items-center gap-3">
                                                <span>நிகழ்வுத் தொகுப்பு</span>
                                                <div className="h-px flex-1 bg-slate-100" />
                                            </h4>
                                            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                                                {/* Re-include poster as first option ONLY if it's NOT already in the photos loop to avoid duplicates */}
                                                <div 
                                                    onClick={() => setActiveMediaUrl(getAssetUrl(selectedPub.poster))}
                                                    className={`flex-shrink-0 w-32 aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer snap-start ${activeMediaUrl === getAssetUrl(selectedPub.poster) ? 'border-amber-500 scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`}
                                                >
                                                    <img src={getAssetUrl(selectedPub.poster)} className="w-full h-full object-cover" />
                                                </div>
                                                
                                                {/* Filter out the poster from photos to ensure no repeating images */}
                                                {selectedPub.photos
                                                    .filter(img => getAssetUrl(img) !== getAssetUrl(selectedPub.poster))
                                                    .map((img, i) => (
                                                        <div 
                                                            key={i} 
                                                            onClick={() => setActiveMediaUrl(getAssetUrl(img))}
                                                            className={`flex-shrink-0 w-32 aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer snap-start ${activeMediaUrl === getAssetUrl(img) ? 'border-amber-500 scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`}
                                                        >
                                                            <img src={getAssetUrl(img)} className="w-full h-full object-cover" />
                                                        </div>
                                                    ))
                                                }
                                            </div>
                                        </div>
                                    )}

                                    {/* Video Content - Now supports multiple videos */}
                                    {selectedPub.video && (
                                        <div className="pt-4 space-y-10">
                                            <h4 className="text-[11px] font-black text-slate-900 mb-2 uppercase tracking-[0.25em] flex items-center gap-3">
                                                <span>நிகழ்வு ஒளிக்காட்சி</span>
                                                <div className="h-px flex-1 bg-slate-100" />
                                            </h4>
                                            
                                            {(Array.isArray(selectedPub.video) ? selectedPub.video : [selectedPub.video]).map((vSrc, vIdx) => (
                                                <div key={vIdx} className="rounded-3xl overflow-hidden bg-slate-950 aspect-video shadow-2xl group relative border-4 border-white">
                                                    {typeof vSrc === 'string' && vSrc.startsWith('http') ? (
                                                        <iframe 
                                                            src={getYouTubeEmbedUrl(vSrc)}
                                                            className="w-full h-full"
                                                            allowFullScreen
                                                            title={`YouTube video player ${vIdx}`}
                                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                        />
                                                    ) : (
                                                        <video 
                                                            src={getAssetUrl(vSrc)} 
                                                            controls 
                                                            className="w-full h-full object-cover"
                                                        />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
      </div>
    </section>
  );
}

