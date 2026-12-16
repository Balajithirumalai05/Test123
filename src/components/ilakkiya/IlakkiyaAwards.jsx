import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { API_BASE, getAssetUrl } from "../../utils/api";

const getYouTubeEmbedUrl = (url) => {
    if (!url) return null;
    let videoId = '';
    if (url.includes('youtube.com/shorts/')) {
        videoId = url.split('youtube.com/shorts/')[1].split('?')[0];
    } else if (url.includes('youtube.com/live/')) {
        videoId = url.split('youtube.com/live/')[1].split('?')[0];
    } else if (url.includes('v=')) {
        videoId = url.split('v=')[1].split('&')[0];
    } else if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1].split('?')[0];
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
};

export default function IlakkiyaAwards() {
  const [awards, setAwards] = useState([]);
  const [selectedAward, setSelectedAward] = useState(null);
  const [activeMediaUrl, setActiveMediaUrl] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/ilakkiya-awards`, {
      headers: { "Accept": "application/json" }
    })
      .then(res => res.json())
      .then(data => {
        setAwards(Array.isArray(data) ? data : []);
      })
      .catch(err => console.error("Error fetching awards:", err));
  }, []);

  // Update active media when modal opens
  useEffect(() => {
    if (selectedAward) {
      setActiveMediaUrl(getAssetUrl(selectedAward.image));
    }
  }, [selectedAward]);

  return (
    <section className="bg-[#fdfaf5] py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <span className="text-amber-700 font-bold tracking-[0.2em] uppercase text-xs">அங்கீகாரம்</span>
            <h2 className="text-4xl font-black text-slate-800 mt-4 mb-6 leading-tight">
              சிறந்த படைப்பாளிகளுக்கு <br />
              <span className="text-amber-600 italic">மகுடம் சூட்டுதல்</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-10">
              ஒவ்வொரு ஆண்டும் தமிழ் இலக்கிய உலகிற்குப் பங்காற்றிய சிறந்த ஆளுமைகளைக் கண்டறிந்து, அவர்களைக் கவுரவிப்பதன் மூலம் அடுத்த தலைமுறையை ஊக்குவிக்கிறோம்.
            </p>

            <div className="space-y-6">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-xl">🏆</div>
                  <div>
                    <h4 className="font-bold text-slate-800">நேர்மையான தேர்வு</h4>
                    <p className="text-xs text-slate-500">தலைசிறந்த நடுவர் குழுவினால் தேர்வுகள் செய்யப்படுகின்றன.</p>
                  </div>
               </div>
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-xl">🌟</div>
                  <div>
                    <h4 className="font-bold text-slate-800">உலகளாவிய அங்கீகாரம்</h4>
                    <p className="text-xs text-slate-500">படைப்புகள் உலகளாவிய வாசகர்களிடம் கொண்டு செல்லப்படும்.</p>
                  </div>
               </div>
            </div>
          </motion.div>

          <div className="flex-1 relative w-full">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
               {awards.map((award, idx) => (
                 <motion.div
                   key={award.id}
                   initial={{ opacity: 0, x: 50 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: Math.min(idx * 0.1, 0.5) }}
                   whileHover={{ scale: 1.02 }}
                   onClick={() => setSelectedAward(award)}
                   className="bg-white p-5 rounded-3xl shadow-sm border border-amber-100 flex items-center gap-5 relative z-10 cursor-pointer hover:shadow-md"
                 >
                   <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-amber-50 shadow-sm flex-shrink-0 bg-slate-100 flex items-center justify-center">
                    {award.image ? (
                        <img src={getAssetUrl(award.image)} alt={award.recipient} className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-2xl">🏆</span>
                    )}
                   </div>
                   <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">{award.year} விருது</span>
                        <span className="text-[9px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 truncate max-w-[100px]">{award.category}</span>
                      </div>
                      <h4 className="text-sm font-black text-slate-800">{award.recipient}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{award.title}</p>
                   </div>
                 </motion.div>
               ))}
            </div>
          </div>

        </div>
      </div>

      {/* Detail View Modal */}
      <AnimatePresence>
            {selectedAward && (
                <div className="fixed inset-0 z-[10000] flex items-center justify-center p-2 sm:p-4">
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedAward(null)}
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
                            onClick={() => setSelectedAward(null)}
                            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white flex items-center justify-center text-slate-500 z-[100] transition-colors shadow-sm border border-slate-100"
                        >✕</button>

                        <div className="flex flex-col md:flex-row h-full w-full overflow-hidden">
                            
                            {/* ── Left Side: Fixed Full Cover (Dynamic) ── */}
                            <div className="w-full md:w-1/2 h-[40vh] md:h-full relative overflow-hidden bg-slate-100 flex-shrink-0 flex items-center justify-center">
                                <AnimatePresence mode="wait">
                                    {activeMediaUrl ? (
                                        <motion.img 
                                            key={activeMediaUrl}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.4 }}
                                            src={activeMediaUrl} 
                                            className="w-full h-full object-cover" 
                                            alt={selectedAward.title}
                                        />
                                    ) : (
                                        <span className="text-9xl">🏆</span>
                                    )}
                                </AnimatePresence>
                                <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-transparent pointer-events-none" />
                            </div>
                            
                            {/* ── Right Side: Scrollable Details ── */}
                            <div className="w-full md:w-1/2 h-full overflow-y-auto bg-white p-8 md:p-12 lg:p-16 scroll-smooth scrollbar-hide">
                                <div className="max-w-xl mx-auto">
                                    <div className="mb-10">
                                        <span className="text-amber-700 font-bold uppercase tracking-widest text-[10px] mb-3 block">{selectedAward.year} - {selectedAward.category}</span>
                                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-4">
                                            {selectedAward.title}
                                        </h2>
                                        <div className="flex items-center gap-3">
                                            <div className="h-px w-8 bg-amber-500" />
                                            <p className="text-xl font-medium text-slate-500 italic block">விருதாளர்: <span className="text-slate-800 font-bold ml-1">{selectedAward.recipient}</span></p>
                                        </div>
                                    </div>

                                    {/* Info Grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12 py-8 border-y border-slate-100">
                                        <div className="space-y-6">
                                            <div className="group">
                                                <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-1.5 group-hover:text-amber-600 transition-colors">வழங்கியவர்</label>
                                                <p className="text-slate-800 text-sm font-bold">{selectedAward.presented_by || "தமிழ் அந்தாதி இலக்கிய அமைப்பு"}</p>
                                            </div>
                                            <div className="group">
                                                <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-1.5 group-hover:text-amber-600 transition-colors">தேதி</label>
                                                <p className="text-slate-800 text-sm font-bold">{selectedAward.date || "—"}</p>
                                            </div>
                                        </div>
                                        <div className="space-y-6">
                                            <div className="group">
                                                <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-1.5 group-hover:text-amber-600 transition-colors">இடம்</label>
                                                <p className="text-slate-800 text-sm font-bold">{selectedAward.location || "—"}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    {selectedAward.description && (
                                        <div className="mb-14">
                                            <h4 className="text-[11px] font-black text-slate-900 mb-6 uppercase tracking-[0.25em] flex items-center gap-3">
                                                <span>விருது சிறுகுறிப்பு</span>
                                                <div className="h-px flex-1 bg-slate-100" />
                                            </h4>
                                            <p className="text-slate-700 leading-relaxed text-lg whitespace-pre-wrap">
                                                {selectedAward.description}
                                            </p>
                                        </div>
                                    )}

                                    {/* Gallery */}
                                    {selectedAward.photos && selectedAward.photos.length > 0 && (
                                        <div className="mb-14">
                                            <h4 className="text-[11px] font-black text-slate-900 mb-8 uppercase tracking-[0.25em] flex items-center gap-3">
                                                <span>நிகழ்வுத் தொகுப்பு</span>
                                                <div className="h-px flex-1 bg-slate-100" />
                                            </h4>
                                            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                                                {selectedAward.image && (
                                                    <div 
                                                        onClick={() => setActiveMediaUrl(getAssetUrl(selectedAward.image))}
                                                        className={`flex-shrink-0 w-32 aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer snap-start ${activeMediaUrl === getAssetUrl(selectedAward.image) ? 'border-amber-500 scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`}
                                                    >
                                                        <img src={getAssetUrl(selectedAward.image)} className="w-full h-full object-cover" />
                                                    </div>
                                                )}
                                                
                                                {selectedAward.photos
                                                    .filter(img => getAssetUrl(img) !== getAssetUrl(selectedAward.image))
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

                                    {/* Video Content */}
                                    {selectedAward.video && (
                                        <div className="pt-4 space-y-10">
                                            <h4 className="text-[11px] font-black text-slate-900 mb-2 uppercase tracking-[0.25em] flex items-center gap-3">
                                                <span>நிகழ்வு ஒளிக்காட்சி</span>
                                                <div className="h-px flex-1 bg-slate-100" />
                                            </h4>
                                            
                                            {(Array.isArray(selectedAward.video) ? selectedAward.video : [selectedAward.video]).map((vSrc, vIdx) => (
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
    </section>
  );
}
