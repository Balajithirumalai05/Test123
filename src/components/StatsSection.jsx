import { FaUsers, FaHandsHelping, FaBook, FaLeaf } from "react-icons/fa";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("stats-section");
      if (element) {
        const top = element.getBoundingClientRect().top;
        if (top < window.innerHeight - 120) {
          setIsVisible(true);
          window.removeEventListener("scroll", handleScroll);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.22 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, rotate: -4 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 16,
      },
    },
  };

  const statItems = [
    {
      icon: <FaHandsHelping className="text-4xl" />,
      value: "50+",
      label: "Community Projects",
      color: "from-[#f97316] to-[#F2994A]"
    },
    {
      icon: <FaUsers className="text-4xl" />,
      value: "120+",
      label: "Active Volunteers",
      color: "from-[#0ea5e9] to-[#06b6d4]"
    },
    {
      icon: <FaBook className="text-4xl" />,
      value: "200+",
      label: "Students Supported",
      color: "from-[#f97316] to-[#F2994A]"
    },
    {
      icon: <FaLeaf className="text-4xl" />,
      value: "10+",
      label: "Awareness Campaigns",
      color: "from-[#0ea5e9] to-[#06b6d4]"
    },
  ];

  return (
    <section
      id="stats-section"
      className="relative py-20 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-gray-50 to-white overflow-hidden"
    >
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <p className="text-sm font-semibold text-[#f97316] uppercase tracking-wider mb-3">
          Our Impact
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Serving Communities — <span className="text-[#0ea5e9]">One Step</span> at a Time
        </h2>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
      >
        {statItems.map((item, index) => (
          <motion.div
            key={index}
            className="relative z-20 group"
            variants={itemVariants}
            whileHover={{ y: -6, rotate: 0.5, transition: { duration: 0.4 } }}
          >
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 h-full flex flex-col items-center">
              <div className={`mb-6 p-4 rounded-full bg-gradient-to-br ${item.color} text-white shadow-lg`}>
                {item.icon}
              </div>

              <motion.h3
                className="text-4xl font-bold text-gray-900 mb-3"
                initial={{ scale: 0.85 }}
                animate={isVisible ? { scale: 1 } : {}}
                transition={{ delay: index * 0.15 }}
              >
                {item.value}
              </motion.h3>

              <p className="text-gray-600 font-medium text-center">
                {item.label}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default StatsSection;
