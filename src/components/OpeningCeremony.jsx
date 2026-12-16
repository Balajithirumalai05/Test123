import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import img14 from "/assets/images/andadi14.jpeg";
import img15 from "/assets/images/andadi15.jpeg";
import img16 from "/assets/images/andadi16.jpeg";
import img17 from "/assets/images/andadi17.jpeg";
import img18 from "/assets/images/andadi18.jpeg";
import img19 from "/assets/images/andadi19.jpeg";
import img20 from "/assets/images/andadi20.jpeg";
import img21 from "/assets/images/andadi21.jpeg";
import img22 from "/assets/images/andadi22.jpeg";

const openingImages = [
  img14,
  img15,
  img16,
  img17,
  img18,
  img19,
  img20,
  img21,
  img22,
];

const SLIDE_INTERVAL_MS = 4000;

export default function OpeningCeremony() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % openingImages.length);
    }, SLIDE_INTERVAL_MS);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused]);

  return (
    <section className="py-16 md:py-20 px-4 md:px-8 bg-slate-50" id="opening-ceremony">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-block w-16 h-1 bg-teal-500 rounded-full mb-4" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Tamil Andhadhi Charitable Trust – Opening Ceremony
          </h2>
          <p className="text-gray-600 mt-2 text-lg max-w-2xl mx-auto">
            Glimpses from our opening ceremony.
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white">
          <div className="aspect-video w-full relative">
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={openingImages[index]}
                alt={`Opening ceremony ${index + 1}`}
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              />
            </AnimatePresence>
          </div>

          {/* Stop / Play button — top right */}
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
            aria-label={isPaused ? "Resume slideshow" : "Stop slideshow"}
          >
            {isPaused ? (
              <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 6h4v12H6zm8 0h4v12h-4z" />
              </svg>
            )}
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {openingImages.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === index ? "bg-white scale-125" : "bg-white/60 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
