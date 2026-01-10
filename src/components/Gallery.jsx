// Gallery.jsx (module-import approach)
import React, { useState, useEffect } from "react";
import img1 from "/assets/images/andadi1.jpeg";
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
  { src: img1, caption: "Tamil Andadi"},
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

function Gallery() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white" id="gallery">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
          Our <span className="text-teal-600">Gallery</span>
        </h2>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Moments from our education, public welfare, arts & volunteer programs — join us and be part of the change.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, index) => (
            <button
              key={index}
              onClick={() => setSelected(img)}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 focus:outline-none"
              aria-label={`Open image: ${img.caption}`}
            >
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <h3 className="text-white text-xl font-semibold translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.caption}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.caption}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute -top-10 right-0 text-white text-3xl hover:text-teal-300 transition-colors"
              onClick={() => setSelected(null)}
              aria-label="Close image"
            >
              &times;
            </button>

            <img
              src={selected.src}
              alt={selected.caption}
              className="max-h-[85vh] w-full object-contain rounded"
            />

            <div className="mt-4 text-center text-white">
              <p className="font-semibold">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
