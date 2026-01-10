import { FaBook, FaHandsHelping, FaPalette, FaUsers, FaBullhorn, FaBalanceScale } from "react-icons/fa";
import { motion } from "framer-motion";

const featureVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.45
    }
  })
};

function About() {
  const features = [
    { 
      icon: <FaBook className="text-xl" />,
      text: "Education Support — skill-building, mentorship and student assistance" 
    },
    { 
      icon: <FaHandsHelping className="text-xl" />,
      text: "Public Welfare — tree plantation, blood donation, cleanliness drives" 
    },
    { 
      icon: <FaPalette className="text-xl" />,
      text: "Arts & Culture — events, talent promotion and traditional arts support" 
    },
    { 
      icon: <FaUsers className="text-xl" />,
      text: "Volunteer Development — leadership, field training and team-building" 
    },
    { 
      icon: <FaBullhorn className="text-xl" />,
      text: "Awareness Initiatives — voting, education, health & safety campaigns" 
    },
    { 
      icon: <FaBalanceScale className="text-xl" />,
      text: "Integrity & Transparency — non-political, accountable and open" 
    }
  ];

  return (
    <section 
      className="relative px-6 py-20 md:py-28 bg-gradient-to-br from-[#f8fafb] to-[#eef2f7] overflow-hidden"
      id="about"
    >
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#0ea5e9] bg-opacity-6 blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#f97316] bg-opacity-6 blur-3xl"></div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
        <motion.div 
          className="relative w-full max-w-xl"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative z-10 bg-white p-3 rounded-tl-[32px] rounded-br-[32px] shadow-2xl">
            <div className="rounded-tl-[24px] rounded-br-[24px] overflow-hidden">
              <img
                src="/assets/images/whoweare.png"
                alt="Tamil Andhathi"
                className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full border-4 border-[#F97316] rounded-tl-[32px] rounded-br-[32px]"></div>
        </motion.div>

        <motion.div 
          className="w-full max-w-2xl"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <motion.p 
            className="text-sm font-semibold text-[#F97316] uppercase tracking-widest mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
          >
            Who We Are
          </motion.p>
          
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
          >
            Tamil Andhathi — A united, non-political platform for youth and volunteers
          </motion.h2>
          
          <motion.p 
            className="text-gray-700 mb-6 leading-relaxed text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45 }}
          >
            Tamil Andhathi is a non-political, non-profit platform created to transform the potential of Tamil youth,
            students, creators, artists, and volunteers into meaningful social service. We promote education, culture,
            youth development, awareness, and public welfare — operating with full transparency and no political influence.
          </motion.p>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.55 }}
          >
            <div className="bg-white p-4 rounded-lg shadow-md text-center">
              <p className="text-lg font-semibold text-[#0ea5e9] mb-1">Non-political</p>
              <p className="text-sm text-gray-600">Service without political influence</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md text-center">
              <p className="text-lg font-semibold text-[#F97316] mb-1">Transparency</p>
              <p className="text-sm text-gray-600">Open and accountable operations</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md text-center">
              <p className="text-lg font-semibold text-[#10b981] mb-1">Community-first</p>
              <p className="text-sm text-gray-600">Public welfare is our primary focus</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md text-center">
              <p className="text-lg font-semibold text-[#8b5cf6] mb-1">Inclusive</p>
              <p className="text-sm text-gray-600">Open to youth, students, creators and volunteers</p>
            </div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.08 }}
          >
            {features.map((feature, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3 p-3 rounded-lg bg-white bg-opacity-80 backdrop-blur-sm"
                variants={featureVariants}
                custom={i}
                whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(2,6,23,0.08)" }}
              >
                <div className="bg-[#0ea5e9] text-white p-2 rounded-lg flex items-center justify-center">
                  {feature.icon}
                </div>
                <p className="text-gray-800 font-medium">{feature.text}</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.48 }}
          >
            <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#F97316] mb-2">—</div>
              <p className="text-sm md:text-base text-gray-600 uppercase tracking-wider">Established to unite youth</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#0ea5e9] mb-2">—</div>
              <p className="text-sm md:text-base text-gray-600 uppercase tracking-wider">Multiple community programs</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#F97316] mb-2">—</div>
              <p className="text-sm md:text-base text-gray-600 uppercase tracking-wider">Transparent & volunteer-led</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
