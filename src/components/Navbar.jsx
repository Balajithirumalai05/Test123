import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useCallConfirmation from './useCallConfirmation';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { handleCallClick, CallConfirmationModal } = useCallConfirmation('+919943496744');
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // CENTER MENU (Donate removed)
  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Contact', id: 'contact' }
  ];

  const handleClick = (id) => {
    if (id === 'home') navigate('/');
    else navigate(`/${id}`);
    setIsOpen(false);
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
    hover: { scale: 1.07, color: '#0ea5e9' }
  };

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200'
            : 'bg-white/90 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 lg:px-8 h-20 relative">

          {/* LEFT — LOGOS */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <img
              src="/assets/images/logo_1.png"
              alt="Tamil Andhathi"
              className="w-24 h-28 object-contain -ml-10"
            />

            <img
              src="/assets/images/t_a_text.png"
              alt="Tamil Andhathi Text"
              className="w-44 h-auto object-contain -ml-8 mt-2"
            />
          </div>

          {/* CENTER — MENU */}
          <ul className="hidden lg:flex space-x-8 absolute left-1/2 transform -translate-x-1/2">
            {menuItems.map(({ label, id }) => (
              <motion.li
                key={id}
                variants={navItemVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                transition={{ duration: 0.2 }}
              >
                <button
                  onClick={() => handleClick(id)}
                  className="text-gray-800 font-medium px-3 py-2 hover:text-teal-600 transition-colors"
                >
                  {label}
                </button>
              </motion.li>
            ))}
          </ul>

          {/* RIGHT — DONATE + REACH OUT + NGO LOGO */}
          <div className="hidden lg:flex items-center gap-4">

            {/* DONATE */}
            <motion.button
              onClick={() => navigate('/donate')}
              className="px-6 py-2 rounded-full font-medium
                         bg-red-50 border border-red-300 text-red-600
                         hover:bg-red-100 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Donate
            </motion.button>

            {/* REACH OUT */}
            <motion.button
              onClick={handleCallClick}
              className="px-6 py-2 bg-gradient-to-r from-teal-600 to-teal-700
                         text-white font-medium rounded-full shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Reach Out
            </motion.button>

            {/* NGO LOGO */}
            <img
              src="/assets/images/ngo.png"
              alt="NGO Logo"
              className="w-12 h-12 object-contain rounded-full border border-white/20 shadow-sm"
            />
          </div>

          {/* MOBILE — MENU BUTTON */}
          <div className="lg:hidden flex items-center gap-2">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 p-2"
              whileTap={{ scale: 0.9 }}
            >
              {!isOpen ? (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </motion.button>

            <img
              src="/assets/images/ngo.png"
              alt="NGO Logo"
              className="w-10 h-10 object-contain rounded-full"
            />
          </div>
        </div>

        {/* MOBILE DROPDOWN */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-white/95 backdrop-blur-md shadow-md"
            >
              <ul className="flex flex-col p-4 space-y-2">

                {menuItems.map(({ label, id }) => (
                  <li key={id}>
                    <button
                      onClick={() => handleClick(id)}
                      className="block w-full text-left px-4 py-3
                                 text-gray-800 font-medium rounded-lg
                                 hover:bg-teal-50"
                    >
                      {label}
                    </button>
                  </li>
                ))}

                {/* MOBILE DONATE */}
                <button
                  onClick={() => {
                    navigate('/donate');
                    setIsOpen(false);
                  }}
                  className="w-full px-6 py-3 rounded-full font-medium
                             bg-red-50 border border-red-300 text-red-600"
                >
                  Donate
                </button>

                {/* MOBILE REACH OUT */}
                <button
                  onClick={handleCallClick}
                  className="w-full px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700
                             text-white font-medium rounded-full"
                >
                  Reach Out
                </button>

              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <CallConfirmationModal />
    </>
  );
}

export default Navbar;
