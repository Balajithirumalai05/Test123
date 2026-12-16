import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn,
  FaYoutube,
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt,
  FaCheckCircle,
  FaArrowRight
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {

  const socialLinks = [
    { 
      icon: FaYoutube, 
      url: "https://youtube.com/channel/UC002u4FrT9edoUmnSZyNNLQ?si=eRqZh8yPdF9_BaQo" 
    },
    { 
      icon: FaInstagram, 
      url: "https://www.instagram.com/tamilandhadhi_official__/" 
    },
    { 
      icon: FaTwitter, 
      url: "https://x.com/TamilAndhadhi" 
    },
    { 
      icon: FaLinkedinIn, 
      url: "https://www.linkedin.com/in/siva-isravel-2ab096394/" 
    },
    { 
      icon: FaFacebookF, 
      url: "https://www.facebook.com/profile.php?id=61580670393187" 
    }
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <footer className="bg-[#06202A] text-white pt-20 pb-10 px-4 md:px-8 lg:px-16">
      
      <motion.div 
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >

        {/* Branding + Social */}
        <motion.div variants={itemVariants}>
          <h3 className="text-2xl font-bold mb-4">
            Tamil Anthathi
          </h3>
          <p className="text-gray-300 mb-6 leading-relaxed">
            A non-political, non-profit platform uniting Tamil youth, students,
            creators, artists and volunteers for the betterment of society.
          </p>

          <div className="flex space-x-4 flex-wrap">
            {socialLinks.map((item, index) => (
              <motion.a
                key={index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full 
                           bg-gradient-to-br from-[#f97316] to-[#06b6d4]
                           flex items-center justify-center text-white
                           hover:opacity-90 transition-all duration-300"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <item.icon className="text-lg" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={itemVariants}>
          <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-[#0ea5e9]">
            Quick Links
          </h3>
          <ul className="space-y-3">
            {[
              { label: "Home", id: "home" },
              { label: "About Us", id: "about" },
              { label: "Services", id: "services" },
              { label: "Contact", id: "contact" }
            ].map((item, index) => (
              <motion.li
                key={index}
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="text-gray-300 hover:text-white 
                             flex items-center transition-colors"
                >
                  <FaArrowRight className="text-[#06b6d4] mr-3 text-sm" />
                  {item.label}
                </button>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Our Services */}
        <motion.div variants={itemVariants}>
          <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-[#0ea5e9]">
            Our Services
          </h3>
          <ul className="space-y-3">
            {[
              "Education & Student Development",
              "Public Welfare Activities",
              "Arts & Cultural Development",
              "Volunteer Development Programs",
              "Awareness Initiatives"
            ].map((service, index) => (
              <motion.li
                key={index}
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="flex items-center text-gray-300"
              >
                <FaCheckCircle className="text-[#06b6d4] mr-3 text-sm" />
                {service}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div variants={itemVariants}>
          <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-[#0ea5e9]">
            Contact Us
          </h3>
          <ul className="space-y-4 text-gray-300">
            
            <motion.li
              className="flex items-start"
              whileHover={{ x: 6 }}
            >
              <div className="bg-[#06b6d4] p-2 rounded-full mr-4">
                <FaMapMarkerAlt className="text-white" />
              </div>
              <span>
                2/38-152, Krishna Nagar, Post Office, Pongupalayam,<br />
                Tiruppur – 641 666.
              </span>
            </motion.li>

            <motion.li
              className="flex items-center"
              whileHover={{ x: 6 }}
            >
              <div className="bg-[#06b6d4] p-2 rounded-full mr-4">
                <FaPhoneAlt className="text-white" />
              </div>
              <a href="tel:+919943496744" className="hover:text-white">
                +91 99434 96744
              </a>
            </motion.li>

            <motion.li
              className="flex items-center"
              whileHover={{ x: 6 }}
            >
              <div className="bg-[#06b6d4] p-2 rounded-full mr-4">
                <FaEnvelope className="text-white" />
              </div>
              <a
                href="mailto:tamilandhadingo@gmail.com"
                className="hover:text-white"
              >
                tamilandhadingo@gmail.com
              </a>
            </motion.li>
          </ul>
        </motion.div>
      </motion.div>

      {/* Bottom Bar */}
      <motion.div
        className="max-w-7xl mx-auto pt-12 mt-12 border-t border-white/10 
                   text-center text-gray-300 text-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      >
        <p>
          © {new Date().getFullYear()} Tamil Anthathi. All Rights Reserved.
        </p>
        <p className="mt-3">
          Designed by{" "}
          <a
            href="https://imperadigitalsolution.com"
            className="text-teal-300 font-semibold hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Impera Digital Solution
          </a>
        </p>
      </motion.div>
    </footer>
  );
}
