import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import bg from "/assets/images/heroicbanner.png";
import AadharikaSupportModal from "./AadharikaSupportModal";

function HeroSection() {
  const [isMobile, setIsMobile] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const navigate = useNavigate();
  const ref = useRef(null);
  const services = [
    {
      title: "Education Support",
      description:
        "Skill development programs, career guidance, mentorship and support for deserving students.",
      image: "/assets/images/service/educationalsupport.png",
    },
    {
      title: "Public Welfare Services",
      description:
        "Tree plantation, blood donation camps, awareness campaigns, cleanliness drives and community aid.",
      image: "/assets/images/service/publicwelfare.png",
    },
    {
      title: "Arts & Cultural Development",
      description:
        "Cultural events, talent promotion, preserving traditional arts and providing platforms for artists.",
      image: "/assets/images/service/arts.png",
    },
    {
      title: "Volunteer Development Programs",
      description:
        "Leadership training, organizational skills, field training and team-building to build strong volunteers.",
      image: "/assets/images/service/volunteer.png",
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // WhatsApp Click
  const handleWhatsAppClick = () => {
    const phone = "+919943496744";
    const message = encodeURIComponent("Hi, I would like to know more!");
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  };

  return (
    <>
      <section
  ref={ref}
  className="relative w-full h-screen bg-no-repeat flex items-center"
>
  <div
    className="absolute inset-0 bg-cover bg-center md:hidden"
    style={{ backgroundImage: `url(/assets/images/heroicbannermobile.png)` }}
  ></div>

  <div
    className="absolute inset-0 hidden md:block bg-cover bg-center"
    style={{ backgroundImage: `url(${bg})` }}
  ></div>

  <div className="absolute inset-0 bg-black bg-opacity-60"></div>

  <motion.div
    className="
      relative z-10 w-full px-6 md:px-0 flex flex-col items-center
      md:items-end md:pr-12 lg:pr-20
    "
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >
    <motion.img
      src="/assets/images/logo_1.png"
      alt="Hero Top Logo"
      className="w-[200px] md:w-[260px] lg:w-[240px] md:mb-[-120px] mb-[-80px] mr-0 md:mr-[200px] lg:mr-60"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    />

    <motion.img
      src="/assets/herologo.png"
      alt="Tamil Andhadhi Logo"
      className="w-[290px] md:w-[460px] lg:w-[580px] max-w-full mr-0 md:mr-20 lg:mt-[-50px] md:mt-[-50px] mt-[-40px]"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    />

    <div
      className="
        mt-6 flex flex-col md:flex-row items-center gap-3 w-full max-w-[280px] md:w-auto md:max-w-none
        translate-x-0
        md:translate-x-[-150px] md:-translate-y-4
        lg:-translate-x-24 lg:-translate-y-10
        transition-transform mt-[-20px] lg:-mr-10
      "
    >
      <motion.button
        className="w-full md:w-auto px-6 h-12 border border-white/80 text-white rounded-xl font-bold bg-white/5 backdrop-blur-sm hover:bg-white hover:text-black transition-all flex items-center justify-center shadow-md hover:shadow-lg"
        onClick={() => navigate("/contact")}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        Join as a Member
      </motion.button>

      <motion.button
        className="w-full md:w-auto px-6 h-12 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg shadow-emerald-950/20"
        onClick={handleWhatsAppClick}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          className="w-5 h-5"
        />
        WhatsApp
      </motion.button>

      <motion.button
        onClick={() => navigate("/donate")}
        className="w-full md:w-auto px-8 h-12 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold transition-all flex items-center justify-center shadow-md hover:shadow-lg shadow-red-950/20"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        Donate
      </motion.button>

      <motion.button
        onClick={() => setShowSupportModal(true)}
        className="w-full md:w-auto px-6 h-12 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-bold transition-all flex items-center justify-center shadow-md hover:shadow-lg shadow-amber-950/20"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        ஆதரிக்க
      </motion.button>
    </div>

  </motion.div>
</section>

      <div className="py-16 px-4 md:px-8 lg:px-16 bg-gray-900" id="services">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h3 className="text-[#F19A23] font-semibold text-lg md:text-xl mb-3">
              Our Key Activities
            </h3>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Unite. Serve. Empower.
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              A non-political platform focused on education, culture, awareness and community welfare.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={!isMobile ? { y: -8 } : {}}
                className="group rounded-xl overflow-hidden bg-gray-800 shadow-lg"
              >
                <div className="relative h-48 md:h-40 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  />
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-300 text-sm">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Aadharika Support Modal */}
      <AadharikaSupportModal
        isOpen={showSupportModal}
        onClose={() => setShowSupportModal(false)}
      />
    </>
  );
}

export default HeroSection;
