// Services.jsx
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBook, FaHandsHelping, FaPalette, FaUsers, FaBullhorn } from "react-icons/fa";
import services from '../data/servicesData';

export default function Services() {
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // map icons to services by slug (keeps data separate)
  const iconMap = {
    "education-student-development": <FaBook />,
    "public-welfare-activities": <FaHandsHelping />,
    "arts-cultural-development": <FaPalette />,
    "volunteer-development-programs": <FaUsers />,
    "awareness-initiatives": <FaBullhorn />
  };

  const gradientMap = {
    "education-student-development": "from-[#f97316]/20 to-[#0ea5e9]/20",
    "public-welfare-activities": "from-[#10b981]/20 to-[#f97316]/20",
    "arts-cultural-development": "from-[#8b5cf6]/20 to-[#06b6d4]/20",
    "volunteer-development-programs": "from-[#f97316]/20 to-[#0ea5e9]/20",
    "awareness-initiatives": "from-[#0ea5e9]/20 to-[#06b6d4]/20"
  };

  const colorMap = {
    "education-student-development": "text-[#0ea5e9]",
    "public-welfare-activities": "text-[#10b981]",
    "arts-cultural-development": "text-[#8b5cf6]",
    "volunteer-development-programs": "text-[#f97316]",
    "awareness-initiatives": "text-[#0ea5e9]"
  };

  const goToService = (slug) => {
    navigate(`/services/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden" id='services'>
      <div className="relative py-20 pt-28 px-4 md:px-8 lg:px-16 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-16 text-center">
            <div className="inline-block mb-4">
              <div className="w-24 h-1 bg-gradient-to-r from-[#f97316] to-[#0ea5e9] rounded-full mx-auto mb-4" />
              <h3 className="text-[#f97316] font-semibold text-sm md:text-base mb-2 tracking-wider">OUR SERVICES</h3>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
              Programs that <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#f97316] to-[#0ea5e9]">Unite</span> and Empower Communities
            </h1>

            <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
              Tamil Anthathi brings together youth, students, creators and volunteers to run education, cultural, welfare and awareness programs — all with full transparency and no political influence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {services.map((s) => (
              <motion.div
                key={s.slug}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-100 cursor-pointer"
                onClick={() => goToService(s.slug)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') goToService(s.slug); }}
                role="button"
                tabIndex={0}
                aria-label={`Open details for ${s.title}`}
                whileHover={!isMobile ? { y: -8, scale: 1.01 } : {}}
                transition={{ type: "spring", stiffness: 120 }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${gradientMap[s.slug]} opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />

                <div className="relative h-64 md:h-72 overflow-hidden rounded-t-2xl">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-6 right-6 w-14 h-14 bg-white/90 rounded-lg flex items-center justify-center text-2xl shadow">
                    {iconMap[s.slug]}
                  </div>
                </div>

                <div className="relative p-6 md:p-8">
                  <h3 className={`text-2xl md:text-3xl font-bold mb-3 ${colorMap[s.slug]}`}>{s.title}</h3>
                  <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">{s.description}</p>

                  <div className="flex flex-wrap gap-3 items-center">
                    <button onClick={(e) => { e.stopPropagation(); goToService(s.slug); }} className="px-4 py-2 border border-gray-200 rounded-full text-gray-700 bg-white hover:bg-gray-50">Learn More</button>
                    <button onClick={(e) => { e.stopPropagation(); navigate('/projects'); }} className="px-4 py-2 border border-gray-200 rounded-full text-gray-700 bg-white hover:bg-gray-50">View Projects</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-gray-700 mb-6">Want to support or participate? Become a member or volunteer today.</p>
            <div className="flex items-center justify-center gap-4">
              <button onClick={() => navigate('/join')} className="px-6 py-3 bg-teal-600 text-white rounded-full font-medium shadow-md">Become a Member</button>
              <a href="#contact" className="px-6 py-3 border border-gray-200 rounded-full text-gray-700 bg-white">Contact Us</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
