import React, { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import {
  FaGraduationCap,
  FaHandsHelping,
  FaPalette,
  FaUsers,
  FaPhone,
  FaChevronDown
} from "react-icons/fa";
import bg from "/assets/images/dog.jpg";
import useCallConfirmation from "./useCallConfirmation";

const iconSize = 20;

const featureVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" }
  })
};

const HeroSection = () => {
  const { handleCallClick, CallConfirmationModal } =
    useCallConfirmation("+919943496744");

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView, controls]);

  const features = [
    { text: "Education & Youth", Icon: FaGraduationCap, color: "text-teal-400" },
    { text: "Public Welfare", Icon: FaHandsHelping, color: "text-orange-400" },
    { text: "Arts & Culture", Icon: FaPalette, color: "text-violet-400" },
    { text: "Volunteer Development", Icon: FaUsers, color: "text-sky-400" }
  ];

  return (
    <section
      ref={ref}
      id="home"
      className="relative w-full overflow-hidden bg-[#060B13]"
      aria-label="Hero - Tamil Anthathi"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#060B13] to-black" />

      {/* Brand */}
      <motion.div
        className="absolute top-6 left-6 sm:top-10 sm:left-10 z-30"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center">
            <span className="text-teal-300 text-sm font-semibold">TA</span>
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-white text-sm font-medium">
              Tamil Anthathi
            </span>
            <span className="text-white/60 text-xs">
              Non-political • Non-profit
            </span>
          </div>
        </div>
      </motion.div>

      {/* Main Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-12 items-center py-24 lg:py-32">

          {/* LEFT – CONTENT (70%) */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.12 }
              }
            }}
          >
            <motion.span
              className="inline-block px-4 py-1 rounded-full bg-white/10 text-teal-300 text-sm font-semibold"
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 }
              }}
            >
              Empowering Tamil youth for a better tomorrow
            </motion.span>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              Tamil Anthathi
              <span className="block mt-4 text-lg font-medium text-white/85 max-w-2xl">
                A community where good-hearted people unite to create meaningful
                social change.
              </span>
            </motion.h1>

            <motion.p
              className="max-w-2xl text-white/80 text-base leading-relaxed"
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              We bring together Tamil youth, students, creators, artists and
              volunteers to work on education, culture, welfare and community
              development — transparently and without political influence.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-2"
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            >
              <motion.button
                onClick={handleCallClick}
                className="inline-flex items-center justify-center gap-3 px-6 py-3 
                           bg-gradient-to-r from-orange-500 to-teal-500
                           text-white rounded-xl font-semibold shadow-xl"
                whileHover={{ y: -4 }}
              >
                <FaPhone /> Contact
              </motion.button>

              <motion.a
                href="/services"
                className="inline-flex items-center justify-center px-6 py-3 
                           bg-white text-gray-900 font-semibold rounded-xl shadow-md"
                whileHover={{ y: -3 }}
              >
                View Activities
              </motion.a>
            </motion.div>

            {/* Feature Cards */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-10"
              initial="hidden"
              animate={controls}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08 } }
              }}
            >
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={featureVariants}
                  whileHover={{
                    y: -6,
                    boxShadow: "0 12px 30px rgba(0,0,0,0.3)"
                  }}
                  className="bg-white/10 backdrop-blur rounded-2xl py-4 px-3 text-center"
                >
                  <div className={`mb-2 ${f.color}`}>
                    <f.Icon size={iconSize} />
                  </div>
                  <div className="text-white/90 text-sm font-medium">
                    {f.text}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT – IMAGE (30%) */}
          <motion.aside
            className="lg:col-span-3 relative"
            initial={{ opacity: 0, x: 40 }}
            animate={controls}
            variants={{
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.8, ease: "easeOut" }
              }
            }}
          >
            <div className="relative h-[420px] lg:h-[520px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={bg}
                alt="Tamil Anthathi"
                className="w-full h-full object-cover scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute inset-0 ring-1 ring-white/20 rounded-3xl" />
            </div>
          </motion.aside>
        </div>
      </div>

      

      <CallConfirmationModal />
    </section>
  );
};

export default HeroSection;
