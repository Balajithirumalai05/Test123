import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Palette } from "lucide-react";

export default function EventFloatingButton() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleClick = () => {
    window.dispatchEvent(new CustomEvent("open-event-2026-modal"));
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ delay: 1, duration: 0.4 }}
        className="fixed bottom-5 left-5 z-[40] flex items-center group"
      >
        <div className="relative bg-slate-950/90 backdrop-blur-md text-white border border-amber-400/40 rounded-2xl p-3 sm:p-3.5 shadow-2xl flex items-center gap-3 max-w-xs sm:max-w-sm hover:border-amber-300 transition-all duration-300">
          
          {/* Top Patriotic Line Accent */}
          <div className="absolute top-0 left-3 right-3 h-[2px] bg-gradient-to-r from-orange-500 via-amber-300 to-emerald-500 rounded-full" />

          {/* Dismiss button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setDismissed(true);
            }}
            className="absolute -top-2 -right-2 w-6 h-6 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-full flex items-center justify-center border border-slate-600 transition"
            title="மூடவும்"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          {/* Icon */}
          <button
            onClick={handleClick}
            className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white shadow-lg flex-shrink-0 group-hover:scale-105 transition-transform"
          >
            <Palette className="w-6 h-6" />
          </button>

          {/* Content */}
          <button
            onClick={handleClick}
            className="text-left flex-1 min-w-0 focus:outline-none"
          >
            <div className="flex items-center gap-1 text-[10px] font-extrabold text-amber-300 uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-orange-400 animate-pulse" />
              <span>சிறப்பு போட்டி 2026</span>
            </div>
            <h4 className="text-xs sm:text-sm font-black text-white truncate group-hover:text-amber-200 transition-colors">
              சுதந்திர தின ஓவியப் போட்டி
            </h4>
            <p className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1 mt-0.5">
              <span>முன்பதிவு செய்ய கிளிக் செய்க</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </p>
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
