import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import img23 from "/assets/images/andadi23.jpeg";
import img14 from "/assets/images/andadi14.jpeg";
import img15 from "/assets/images/andadi15.jpeg";
import img16 from "/assets/images/andadi16.jpeg";
import img17 from "/assets/images/andadi17.jpeg";
import img18 from "/assets/images/andadi18.jpeg";
import img19 from "/assets/images/andadi19.jpeg";
import img20 from "/assets/images/andadi20.jpeg";
import img21 from "/assets/images/andadi21.jpeg";
import img22 from "/assets/images/andadi22.jpeg";
import img2 from "/assets/images/andadi2.jpeg";
import img3 from "/assets/images/andadi3.jpeg";
import img4 from "/assets/images/andadi4.jpeg";
import img5 from "/assets/images/andadi5.jpeg";
import img6 from "/assets/images/andadi6.jpeg";
import img7 from "/assets/images/andadi7.jpeg";
import img8 from "/assets/images/andadi8.jpeg";
import img9 from "/assets/images/andadi9.jpeg";
import img10 from "/assets/images/andadi10.jpeg";
import img11 from "/assets/images/andadi11.jpeg";
import img12 from "/assets/images/andadi12.jpeg";

const images = [
  { src: img23, caption: "Tamil Andadi" },
  { src: img14, caption: "Tamil Andadi" },
  { src: img15, caption: "Tamil Andadi" },
  { src: img16, caption: "Tamil Andadi" },
  { src: img17, caption: "Tamil Andadi" },
  { src: img18, caption: "Tamil Andadi" },
  { src: img19, caption: "Tamil Andadi" },
  { src: img20, caption: "Tamil Andadi" },
  { src: img21, caption: "Tamil Andadi" },
  { src: img22, caption: "Tamil Andadi" },
  { src: img2, caption: "Tamil Andadi" },
  { src: img3, caption: "Tamil Andadi" },
  { src: img4, caption: "Tamil Andadi" },
  { src: img5, caption: "Tamil Andadi" },
  { src: img6, caption: "Tamil Andadi" },
  { src: img7, caption: "Tamil Andadi" },
  { src: img8, caption: "Tamil Andadi" },
  { src: img9, caption: "Tamil Andadi" },
  { src: img10, caption: "Tamil Andadi" },
  { src: img11, caption: "Tamil Andadi" },
  { src: img12, caption: "Tamil Andadi" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-600 via-teal-700 to-slate-800 text-white py-16 md:py-24 px-4 md:px-8">
        <div className="absolute inset-0 bg-[url('/assets/images/heroicbanner.png')] bg-cover bg-center opacity-20" />
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block w-16 h-1 bg-teal-300 rounded-full mb-6"
          />
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4"
          >
            Our Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-teal-100 max-w-2xl mx-auto"
          >
            Moments from our education, public welfare, arts & volunteer programs — join us and be part of the change.
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 -mt-8 relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
        >
          {images.map((img, index) => (
            <motion.button
              key={index}
              variants={item}
              onClick={() => setSelected(img)}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg border border-slate-200/80 hover:shadow-xl hover:border-teal-200 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
              aria-label={`View: ${img.caption}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-medium text-sm">{img.caption}</span>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.caption}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute -top-12 right-0 md:right-4 text-white hover:text-teal-300 transition-colors p-2 rounded-full hover:bg-white/10"
                onClick={() => setSelected(null)}
                aria-label="Close"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <img
                src={selected.src}
                alt={selected.caption}
                className="max-h-[85vh] w-full object-contain rounded-xl shadow-2xl"
              />
              <p className="mt-4 text-center text-white font-medium">{selected.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
