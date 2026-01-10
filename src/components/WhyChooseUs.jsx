import { FaBuilding, FaHardHat, FaTools, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const cardVariants = {
  offscreen: {
    y: 50,
    opacity: 0
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8
    }
  }
};

function WhyChooseUs() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("why-choose-us");
      if (element) {
        const top = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (top < windowHeight - 100) {
          setIsVisible(true);
          window.removeEventListener("scroll", handleScroll);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); 
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cards = [
    {
      icon: <FaBuilding className="text-2xl" />,
      title: "Proven Construction Expertise",
      description: "Decades of experience building structures that stand the test of time.",
      active: true
    },
    {
      icon: <FaHardHat className="text-2xl" />,
      title: "Safety First Approach",
      description: "Rigorous safety protocols on every job site for complete peace of mind"
    },
    {
      icon: <FaTools className="text-2xl" />,
      title: "Quality Craftsmanship",
      description: "Skilled tradespeople delivering exceptional workmanship on every project."
    }
  ];

  return (
    <section 
      id="why-choose-us"
      className="px-6 py-20 md:py-28 lg:px-16 bg-gradient-to-br from-[#f8f9fa] via-[#f1f3f5] to-[#e9ecef]"
    >
      <div className="max-w-7xl mx-auto">
        
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.p 
            className="text-[#B91C1C] font-semibold uppercase tracking-wider mb-3 text-sm"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Why Choose Us
          </motion.p>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            Excellence in <span className="text-[#1E3A8A]">Every</span> Project
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="flex flex-col gap-8">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                className={`relative flex items-start gap-6 p-8 rounded-xl bg-white transition-all duration-300 hover:shadow-2xl ${
                  card.active ? "ring-2 ring-[#B91C1C] ring-opacity-50" : "shadow-lg"
                }`}
                initial="offscreen"
                animate={isVisible ? "onscreen" : "offscreen"}
                variants={cardVariants}
                whileHover={{ 
                  y: -8,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
                transition={{ delay: index * 0.15 }}
              >
                <div className={`bg-gradient-to-br ${card.active ? 'from-[#B91C1C] to-[#9A1A1A]' : 'from-[#1E3A8A] to-[#1E40AF]'} text-white rounded-xl p-4 flex-shrink-0 shadow-md`}>
                  {card.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-xl text-gray-800 mb-3">{card.title}</h3>
                  <p className="text-gray-600 mb-4">{card.description}</p>
                  
                </div>
                {card.active && (
                  <div className="absolute -top-3 -right-3 bg-[#B91C1C] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    Popular
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          
          <motion.div 
            className="flex flex-col justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight"
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
            >
              <span className="text-[#B91C1C]">Reliable</span> Construction Solutions
            </motion.h2>
            <motion.p 
              className="text-gray-600 leading-relaxed mb-6 text-lg"
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              We build strong, durable, and functional structures using proven construction 
              methods and premium materials. Our commitment to quality ensures buildings 
              that stand strong for generations.
            </motion.p>
            
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-1 bg-[#1E3A8A] rounded-full"></div>
                <span className="text-gray-500 font-medium">Our Approach</span>
              </div>
              <ul className="space-y-3">
                {[
                  "Client-focused project management",
                  "High-quality material selection",
                  "Modern construction techniques",
                  "On-time and on-budget delivery"
                ].map((item, index) => (
                  <motion.li 
                    key={index}
                    className="flex items-center text-gray-700"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <span className="w-2 h-2 bg-[#B91C1C] rounded-full mr-3"></span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;