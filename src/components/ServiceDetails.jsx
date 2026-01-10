// ServiceDetails.jsx
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import services from '../data/servicesData';
import Footer from './Footer';

export default function ServiceDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = services.find(s => s.slug === slug);

  const [visible, setVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const handleScroll = () => {
      const el = document.getElementById('service-hero');
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        setVisible(true);
        window.removeEventListener('scroll', handleScroll);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center p-12">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Service not found</h2>
          <button onClick={() => navigate('/services')} className="px-4 py-2 bg-teal-600 text-white rounded">Back to Services</button>
        </div>
      </div>
    );
  }

  const openImage = (index) => {
    setDirection(1);
    setSelectedImage(index);
  };
  const closeImage = () => {
    setDirection(-1);
    setSelectedImage(null);
  };
  const changeImage = (step) => {
    setDirection(step);
    setSelectedImage(prev => {
      const len = service.gallery?.length || 0;
      if (prev === null) return 0;
      let n = prev + step;
      if (n < 0) n = len - 1;
      if (n >= len) n = 0;
      return n;
    });
  };

  return (
    <>
      <div id="service-hero" className="relative h-[55vh] min-h-[320px] bg-cover bg-center flex items-center" style={{ backgroundImage: `url(${service.image})` }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/30" />
        <div className="max-w-6xl mx-auto relative z-10 px-6 text-center">
          <motion.h1 initial={{ y: 30, opacity: 0 }} animate={visible ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.2 }} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            {service.title}
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={visible ? { opacity: 1 } : {}} transition={{ delay: 0.45 }} className="text-white/90 max-w-3xl mx-auto text-lg">
            {service.description}
          </motion.p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button onClick={() => navigate('/join')} className="px-5 py-3 rounded-full bg-gradient-to-r from-[#f97316] to-[#0ea5e9] text-white font-medium">Become a Member</button>
            <button onClick={() => navigate('/contact')} className="px-5 py-3 rounded-full bg-white text-gray-800 font-medium">Contact Us</button>
          </div>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What we do — {service.title}</h2>
            <p className="text-gray-700 leading-relaxed mb-6">{service.description}</p>

            <h3 className="text-2xl font-semibold mb-4">Program Highlights</h3>
            <ul className="space-y-4">
              {service.features.map((f, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-[#f97316] to-[#0ea5e9] text-white">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <p className="text-gray-700">{f}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-6">How We Run Programs</h3>
            <div className="space-y-4">
              {[
                { title: "Plan", desc: "Project planning, approvals & resource allocation" },
                { title: "Mobilize", desc: "Gather volunteers & materials" },
                { title: "Execute", desc: "Run programs with local teams" },
                { title: "Report", desc: "Transparent reporting & feedback" }
              ].map((s, i) => (
                <div key={i} className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900">{s.title}</h4>
                  <p className="text-gray-600">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {service.gallery && (
        <motion.section className="py-16 bg-gray-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <h3 className="text-3xl font-bold text-center mb-10">{service.title} — Gallery</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.gallery.map((g, i) => (
                <div key={i} className="overflow-hidden rounded-lg shadow hover:shadow-lg cursor-pointer" onClick={() => openImage(i)}>
                  <img src={g.image} alt={g.title} className="w-full h-48 object-cover" loading="lazy" />
                  <div className="p-4 bg-white">
                    <h4 className="font-semibold text-gray-900">{g.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence custom={direction}>
            {selectedImage !== null && (
              <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeImage}>
                <div className="relative w-full max-w-5xl h-full max-h-[90vh] flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
                  <button className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 text-white p-3 rounded-full" onClick={() => changeImage(-1)}>‹</button>

                  <motion.div key={selectedImage} custom={direction} initial={{ x: direction > 0 ? 100 : -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: direction > 0 ? -100 : 100, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="w-full h-full flex items-center justify-center">
                    <img src={service.gallery[selectedImage].image} alt={service.gallery[selectedImage].title} className="max-w-full max-h-full object-contain rounded" />
                  </motion.div>

                  <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 text-white p-3 rounded-full" onClick={() => changeImage(1)}>›</button>
                  <button className="absolute top-4 right-4 text-white text-2xl" onClick={closeImage} aria-label="Close gallery">×</button>

                  <div className="absolute bottom-8 left-0 right-0 text-center text-white">
                    <p className="font-semibold">{service.gallery[selectedImage].title}</p>
                    <p className="text-sm opacity-80 mt-2">{`${selectedImage + 1} / ${service.gallery.length}`}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      )}

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 md:px-12 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to get involved?</h3>
          <p className="text-gray-700 mb-6">Join Tamil Anthathi — become a member, volunteer or support our programs.</p>
          <div className="flex items-center justify-center gap-4">
            <button onClick={() => navigate('/join')} className="px-6 py-3 rounded-full bg-teal-600 text-white">Become a Member</button>
            <button onClick={() => navigate('/contact')} className="px-6 py-3 rounded-full bg-white border">Contact Us</button>
          </div>
        </div>
      </section>

    </>
  );
}
