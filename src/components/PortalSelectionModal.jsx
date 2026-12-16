import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePortal, PORTALS } from "../context/PortalContext";
import { API_BASE } from "../utils/api";
import EventRegistrationModal from "./EventRegistrationModal";

const portals = [
  { id: PORTALS.ARAKATTALAI,      tamil: "அறக்கட்டளை",       english: "Trust",                icon: "🏛️", accentColor: "#1565c0", bg: "#EFF6FF", live: true,  delay: 0    },
  { id: PORTALS.ILAKKIYA,         tamil: "இலக்கிய அமைப்பு",  english: "Literary Organization", icon: "📖", accentColor: "#92400e", bg: "#FFFBEB", live: true,  delay: 0.06 },
  { id: PORTALS.PADHIPAGAM,       tamil: "பதிப்பகம்",         english: "Publishing House",      icon: "📚", accentColor: "#166534", bg: "#F0FDF4", live: true,  delay: 0.12 },
  { id: PORTALS.MAADHA_ITHAL,     tamil: "மாத இதழ்",          english: "Monthly Magazine",      icon: "📰", accentColor: "#c62828", bg: "#FEF2F2", live: true,  delay: 0.18 },
  { id: PORTALS.KALAI_KALACHARAM, tamil: "கலை கலாச்சாரம்",   english: "Arts & Culture",        icon: "🎨", accentColor: "#581c87", bg: "#FAF5FF", live: true,  delay: 0.24 },
  { id: PORTALS.MAKKAL_IYAKKAM,   tamil: "மக்கள் இயக்கம்",   english: "People's Movement",    icon: "🤝", accentColor: "#d97706", bg: "#FFFBEB", live: true,  delay: 0.30 },
];

/* ── Map subtitle → portal icon ── */
const SUBTITLE_ICON = {
  "நன்கொடையாளர்":            "🏛️",
  "மாத நன்கொடையாளர்":        "🏛️",
  "உறுப்பினர்":               "🏛️",
  "இலக்கிய ஆதரவாளர்":        "📖",
  "இலக்கிய உறுப்பினர்":      "📖",
  "இலக்கிய விருது பெறுநர்":  "🏆",
  "நூல் வாங்கியவர்":          "📚",
  "ஆதரிப்பாளர்":              "🤝",
  "மக்கள் இயக்க உறுப்பினர்": "🤝",
};

/* ── Ticker CSS ── */
const TICKER_STYLE = `
@keyframes ticker-scroll {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.ticker-track {
  display: flex;
  align-items: center;
  width: max-content;
  animation: ticker-scroll 60s linear infinite;
}
.ticker-track:hover {
  animation-play-state: paused;
}
`;

export default function PortalSelectionModal() {
  const { setSelectedPortal } = usePortal();
  const [hoveredId, setHoveredId]   = useState(null);
  const [exiting, setExiting]       = useState(false);
  const [totalCount, setTotalCount] = useState(null);
  const [allEntries, setAllEntries] = useState([]);
  const [showEventModal, setShowEventModal] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/public/all-names`)
      .then((r) => r.json())
      .then((data) => {
        setAllEntries(data.entries ?? []);
        setTotalCount(data.total ?? (data.entries ?? []).length);
      })
      .catch(() => {});
  }, []);

  const handleSelect = (portal) => {
    if (!portal.live) return;
    setExiting(true);
    setTimeout(() => setSelectedPortal(portal.id), 450);
  };

  /* Double the entries so the loop is seamless */
  const tickerItems = allEntries.length > 0
    ? [...allEntries, ...allEntries]
    : [];

  return (
    <>
      <style>{TICKER_STYLE}</style>
      <AnimatePresence>
        {!exiting && (
          <motion.div
            key="portal-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-start overflow-y-auto"
            style={{
              background: "url('/assets/portalbg.png') center center / cover no-repeat",
            }}
          >
            {/* Layered overlay */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: "rgba(0,0,0,0.42)" }} />

            <div className="relative w-full max-w-6xl mx-auto px-4 pt-6 pb-6 flex flex-col items-center">

              {/* ── Logo Header ── */}
              <motion.div
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="flex flex-col items-center mb-6"
              >
                <div className="flex items-center">
                  <img src="/assets/images/logo_1.png" alt="Tamil Andhadhi Logo"
                    className="w-20 h-20 sm:w-28 sm:h-28 object-contain flex-shrink-0" />
                  <img src="/assets/images/t_a_text.png" alt="Tamil Andhadhi Text"
                    className="w-48 sm:w-72 h-auto object-contain -ml-10 sm:-ml-14" />
                </div>
                <p className="text-white/75 text-xs sm:text-sm mt-1 text-center px-2 drop-shadow">
                  உங்கள் பிரிவை தேர்ந்தெடுக்கவும் · Choose your portal
                </p>
              </motion.div>

              {/* ── Portal Cards ── */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
                {portals.map((portal) => {
                  const isHovered = hoveredId === portal.id;
                  return (
                    <motion.button
                      key={portal.id}
                      type="button"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 + portal.delay }}
                      whileHover={portal.live ? { y: -3 } : {}}
                      onHoverStart={() => setHoveredId(portal.id)}
                      onHoverEnd={() => setHoveredId(null)}
                      onClick={() => handleSelect(portal)}
                      disabled={!portal.live}
                      className="relative text-left rounded-xl overflow-hidden focus:outline-none"
                      style={{
                        background: "rgba(255,255,255,0.92)",
                        backdropFilter: "blur(12px)",
                        border: `1.5px solid ${isHovered && portal.live ? portal.accentColor : "rgba(255,255,255,0.5)"}`,
                        boxShadow: isHovered && portal.live
                          ? `0 12px 40px ${portal.accentColor}40, 0 4px 16px rgba(0,0,0,0.25)`
                          : "0 4px 20px rgba(0,0,0,0.25)",
                        transition: "all 0.22s ease",
                        cursor: portal.live ? "pointer" : "not-allowed",
                        opacity: portal.live ? 1 : 0.7,
                      }}
                    >
                      <div className="h-1 w-full" style={{ background: portal.accentColor }} />
                      <div className="p-3 sm:p-5 flex flex-col gap-2 sm:gap-3">
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center text-lg sm:text-xl flex-shrink-0"
                          style={{ background: portal.bg }}>
                          {portal.icon}
                        </div>
                        <div>
                          <h2 className="font-black leading-snug text-slate-800"
                            style={{ fontSize: "clamp(0.75rem, 2.5vw, 0.95rem)" }}>
                            {portal.tamil}
                          </h2>
                          <p className="text-slate-400 font-medium mt-0.5 hidden sm:block"
                            style={{ fontSize: "0.65rem", letterSpacing: "0.03em" }}>
                            {portal.english}
                          </p>
                        </div>
                        <div className="mt-1">
                          {portal.live ? (
                            <div
                              className="w-full flex items-center justify-center gap-1 py-1.5 sm:py-2 rounded-lg font-semibold transition-all duration-200"
                              style={{
                                background: isHovered ? portal.accentColor : portal.bg,
                                color: isHovered ? "#fff" : portal.accentColor,
                                fontSize: "clamp(0.65rem, 2vw, 0.8rem)",
                              }}
                            >
                              <span>நுழைக</span><span>→</span>
                            </div>
                          ) : (
                            <div className="w-full flex items-center justify-center py-1.5 sm:py-2 rounded-lg font-semibold tracking-widest uppercase"
                              style={{ background: "#f1f5f9", color: "#94a3b8", fontSize: "0.55rem" }}>
                              Coming Soon
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* ══════════════════════════════════════════
                  FEATURED EVENT BANNER (Drawing Competition 2026)
              ══════════════════════════════════════════ */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="mt-6 w-full max-w-4xl bg-gradient-to-r from-orange-600/90 via-amber-600/90 to-emerald-700/90 p-[1.5px] rounded-2xl shadow-2xl backdrop-blur-md"
              >
                <div className="bg-slate-950/85 backdrop-blur-xl p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-white/10">
                  <div className="flex items-center gap-3.5 text-center sm:text-left">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-2xl flex-shrink-0 shadow-lg shadow-orange-500/30">
                      🎨
                    </div>
                    <div>
                      <div className="inline-block px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 font-bold text-[10px] uppercase tracking-wider mb-1">
                        சிறப்பு போட்டி 2026
                      </div>
                      <h3 className="text-white font-black text-base sm:text-lg leading-tight">
                        சுதந்திர தின ஓவியப் போட்டி – 2026
                      </h3>
                      <p className="text-amber-200/80 text-xs mt-0.5 italic">
                        "சுதந்திரத்தின் வண்ணங்கள் – என் இந்தியா, என் பெருமை"
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowEventModal(true)}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg shadow-green-600/30 transition-all flex items-center justify-center gap-2 whitespace-nowrap active:scale-95"
                  >
                    <span>பதிவு செய்ய கிளிக் செய்யவும்</span>
                    <span>→</span>
                  </button>
                </div>
              </motion.div>

              {/* ══════════════════════════════════════════
                  LIVE ACTIVITY TICKER
              ══════════════════════════════════════════ */}
              {tickerItems.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="mt-6 w-full"
                >
                  {/* Label row */}
                  <div className="flex items-center gap-3 mb-3 justify-center">
                    <div className="flex items-center gap-1.5">
                      <div className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                      </div>
                      <span className="text-white/60 text-[10px] font-bold tracking-[0.18em] uppercase">Live</span>
                    </div>
                    <div className="h-px flex-1 max-w-[60px]" style={{ background: "rgba(255,255,255,0.15)" }} />
                    {totalCount !== null && (
                      <span className="text-white/50 text-[11px] font-medium">
                        {totalCount}+ பேர் இணைந்துள்ளனர்
                      </span>
                    )}
                    <div className="h-px flex-1 max-w-[60px]" style={{ background: "rgba(255,255,255,0.15)" }} />
                  </div>

                  {/* Ticker strip */}
                  <div
                    className="relative overflow-hidden rounded-xl"
                    style={{
                      background: "rgba(0,0,0,0.55)",
                      border: "1px solid rgba(255,255,255,0.10)",
                      backdropFilter: "blur(12px)",
                      maskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
                      WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
                    }}
                  >
                    <div className="ticker-track py-3 px-4">
                      {tickerItems.map((entry, idx) => {
                        const icon = SUBTITLE_ICON[entry.subtitle] ?? "⭐";
                        return (
                          <span key={idx} className="inline-flex items-center gap-2 flex-shrink-0">
                            {/* Divider between items */}
                            {idx !== 0 && (
                              <span className="mx-5 text-white/20 text-lg select-none">·</span>
                            )}
                            <span className="text-[11px] select-none">{icon}</span>
                            <span className="text-white font-semibold text-[12px] whitespace-nowrap">
                              {entry.name}
                            </span>
                            <span
                              className="text-[10px] whitespace-nowrap font-medium px-1.5 py-0.5 rounded-md"
                              style={{ background: "rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.60)" }}
                            >
                              {entry.subtitle}
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ── Footer ── */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.95 }}
                className="mt-5 text-white/35 text-[11px] text-center tracking-wider"
              >
                © 2025 Tamil Andhadhi · All rights reserved
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Event Registration Modal (Shown ONLY on Portal Selection Modal page) */}
      <EventRegistrationModal
        forceOpen={showEventModal}
        onCloseCustom={() => setShowEventModal(false)}
      />
    </>
  );
}
