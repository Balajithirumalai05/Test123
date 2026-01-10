import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import bg from "/assets/images/heroicbanner.png";

function HeroSection() {
  const [isMobile, setIsMobile] = useState(false);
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
  {/* ===== MOBILE BG ===== */}
  <div
    className="absolute inset-0 bg-cover bg-center md:hidden"
    style={{ backgroundImage: `url(/assets/images/heroicbannermobile.png)` }}
  ></div>

  {/* ===== DESKTOP BG ===== */}
  <div
    className="absolute inset-0 hidden md:block bg-cover bg-center"
    style={{ backgroundImage: `url(${bg})` }}
  ></div>

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black bg-opacity-60"></div>

  {/* CONTENT — UNTOUCHED */}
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
  className={`
    mt-4 flex gap-4 items-center
    flex-col lg:flex-row
    translate-x-[15px]
    md:translate-x-[-210px] md:-translate-y-4
    lg:-translate-x-40 lg:-translate-y-10
    transition-transform mt-[-20px] lg:-mr-10
  `}
>
  {/* Join Button */}
  <motion.button
    className="px-6 py-2 border border-white text-white rounded-lg 
    hover:bg-white hover:text-black transition text-sm md:text-base translate-x-[-10px]"
    onClick={() => navigate("/contact")}
  >
    Join as a Member
  </motion.button>

  {/* WhatsApp Button */}
  <motion.button
    className="px-6 py-2 bg-green-500 text-white rounded-lg flex items-center gap-2
    hover:bg-green-600 transition text-sm md:text-base ml-2 translate-x-[-10px]"
    onClick={handleWhatsAppClick}
  >
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
      alt="WhatsApp"
      className="w-6 h-6"
    />
    WhatsApp
  </motion.button>

  {/* Donate Button — UNCHANGED */}
  <motion.button
              onClick={() => navigate('/donate')}
              className="px-6 py-2 rounded-full font-medium
                         bg-red-200 border border-red-300 text-red-600
                         hover:bg-red-50 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Donate
            </motion.button>

</div>

  </motion.div>
</section>


      {/* SERVICES SECTION — now COMPLETELY OUTSIDE the Hero Section */}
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
    </>
  );
}

export default HeroSection;
