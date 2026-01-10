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

function StepIntoDream() {
  const features = [
    { 
      icon: <FaBook className="text-xl" />,
      title: "Education Support",
      text: "Skill development, mentorship and support for deserving students." 
    },
    { 
      icon: <FaHandsHelping className="text-xl" />,
      title: "Public Welfare",
      text: "Tree plantation, blood donation camps, cleanliness drives and community aid." 
    },
    { 
      icon: <FaPalette className="text-xl" />,
      title: "Arts & Culture",
      text: "Cultural events, talent promotion and preservation of Tamil arts." 
    },
    { 
      icon: <FaUsers className="text-xl" />,
      title: "Volunteer Development",
      text: "Leadership training, field training and team-building programs." 
    }
  ];

  return (
    <section className="relative w-full bg-gray-50 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#0ea5e9] via-[#f97316] to-[#0ea5e9]"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12">
        {/* Left / Text */}
        <motion.div 
          className="lg:w-1/2 lg:pr-12"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.p 
            className="text-sm font-semibold text-[#F97316] uppercase tracking-wider mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            Who We Are
          </motion.p>

          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
          >
            Tamil Anthathi — Unite. Serve. Empower.
          </motion.h2>

          <motion.p 
            className="text-lg text-gray-700 mb-8 leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
          >
            Tamil Anthathi is a non-political, non-profit platform created to transform the potential of Tamil youth,
            students, creators, artists and volunteers into meaningful social service. We promote education, culture,
            awareness and community welfare while operating with full transparency.
          </motion.p>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.08 }}
          >
            {features.map((feature, i) => (
              <motion.div
                key={i}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
                variants={featureVariants}
                custom={i}
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0,0,0,0.08)" }}
              >
                <div className="flex items-center mb-3">
                  <div className="bg-[#0ea5e9] text-white p-3 rounded-lg mr-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{feature.title}</h3>
                </div>
                <p className="text-gray-600 pl-16">{feature.text}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="flex flex-wrap gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.48 }}
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-[#F97316] mb-2">—</div>
              <p className="text-sm text-gray-600 uppercase tracking-wider">Established to unite youth</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#0ea5e9] mb-2">—</div>
              <p className="text-sm text-gray-600 uppercase tracking-wider">Multiple community programs</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#F97316] mb-2">—</div>
              <p className="text-sm text-gray-600 uppercase tracking-wider">Transparent & volunteer-led</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right / Image */}
        <motion.div 
          className="lg:w-1/2 mt-12 lg:mt-0 relative"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl">
            <img
              src="/images/ta_about_banner.jpg"
              alt="Tamil Anthathi community"
              className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>

          <motion.div 
            className="absolute -bottom-6 -right-6 bg-white p-5 rounded-xl shadow-lg z-20 max-w-xs"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45 }}
          >
            <div className="flex items-start gap-4">
              <div className="bg-[#F97316] text-white p-3 rounded-lg">
                <FaHandsHelping className="text-xl" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Join Us</h3>
                <p className="text-sm text-gray-600">Become a member or volunteer to make a difference</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default StepIntoDream;
