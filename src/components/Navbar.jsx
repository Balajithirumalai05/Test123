import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useCallConfirmation from './useCallConfirmation';
import { useNavigate } from 'react-router-dom';
import { usePortal, PORTALS } from '../context/PortalContext';

/* ── Portal list (mirrors PortalSelectionModal) ── */
const PORTAL_LIST = [
  {
    id: PORTALS.ARAKATTALAI,
    tamil: 'தமிழ் அந்தாதி அறக்கட்டளை',
    shortName: 'அறக்கட்டளை',
    english: 'Tamil Andhadhi Trust',
    icon: '🏛️',
    color: '#1565c0',
    live: true,
  },
  {
    id: PORTALS.ILAKKIYA,
    tamil: 'தமிழ் அந்தாதி இலக்கிய அமைப்பு',
    shortName: 'இலக்கிய அமைப்பு',
    english: 'Literary Organization',
    icon: '📖',
    color: '#7b4f1c',
    live: true,
  },
  {
    id: PORTALS.PADHIPAGAM,
    tamil: 'தமிழ் அந்தாதி பதிப்பகம்',
    shortName: 'பதிப்பகம்',
    english: 'Publishing Books',
    icon: '📚',
    color: '#2e7d32',
    live: true,
  },
  {
    id: PORTALS.MAADHA_ITHAL,
    tamil: 'தமிழ் அந்தாதி மாத இதழ்',
    shortName: 'மாத இதழ்',
    english: 'Monthly Magazine',
    icon: '📰',
    color: '#c62828',
    live: true,
  },
  {
    id: PORTALS.KALAI_KALACHARAM,
    tamil: 'கலை கலாச்சாரம் அமைப்பு',
    shortName: 'கலை கலாச்சாரம்',
    english: 'Arts & Culture Org',
    icon: '🎨',
    color: '#6a1b9a',
    live: true,
  },
  {
    id: PORTALS.MAKKAL_IYAKKAM,
    tamil: 'மக்கள் இயக்கம்',
    shortName: 'மக்கள் இயக்கம்',
    english: "People's Movement",
    icon: '🤝',
    color: '#d97706',
    live: true,
  },
];

/* ── Desktop Portal Switcher Dropdown ── */
function PortalDropdown({ onClose }) {
  const { selectedPortal, setSelectedPortal } = usePortal();
  const navigate = useNavigate();

  const handleSelect = (portal) => {
    if (!portal.live) return;
    setSelectedPortal(portal.id);
    navigate('/');
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.96 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="absolute top-full left-0 mt-2 w-72 rounded-2xl overflow-hidden shadow-2xl border border-gray-700 z-[200]"
      style={{ background: 'rgba(15, 23, 42, 0.97)', backdropFilter: 'blur(16px)' }}
    >
      <ul className="py-2">
        {PORTAL_LIST.map((portal) => {
          const isActive = selectedPortal === portal.id;
          return (
            <li key={portal.id}>
              <button
                onClick={() => handleSelect(portal)}
                disabled={!portal.live}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-all duration-150 group
                  ${portal.live ? 'cursor-pointer hover:bg-white/10' : 'cursor-not-allowed opacity-50'}
                  ${isActive ? 'bg-white/10' : ''}`}
              >
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0 transition-transform group-hover:scale-110"
                  style={{
                    background: `${portal.color}30`,
                    border: `1.5px solid ${portal.color}60`,
                  }}
                >
                  {portal.icon}
                </span>

                <span className="flex flex-col text-left min-w-0">
                  <span
                    className="text-sm font-semibold leading-snug truncate"
                    style={{ color: isActive ? portal.color : '#f1f5f9' }}
                  >
                    {portal.tamil}
                  </span>
                  <span className="text-gray-400 text-xs truncate">
                    {portal.english}
                    {!portal.live && (
                      <span className="ml-2 text-yellow-500 text-[0.6rem] font-semibold">
                        Coming Soon
                      </span>
                    )}
                  </span>
                </span>

                {isActive && (
                  <span
                    className="ml-auto w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: portal.color }}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}

/* ── Mobile Portal Switcher ── */
function MobilePortalSwitcher({ onClose }) {
  const { selectedPortal, setSelectedPortal } = usePortal();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const activePortal = PORTAL_LIST.find((p) => p.id === selectedPortal) || PORTAL_LIST[0];

  const handleSelect = (portal) => {
    if (!portal.live) return;
    setSelectedPortal(portal.id);
    navigate('/');
    onClose();
  };

  return (
    <div className="mt-2 pt-2 border-t border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-all text-left"
      >
        <div className="flex items-center gap-3">
          <span
            className="w-8 h-8 rounded-full flex items-center justify-center text-base flex-shrink-0"
            style={{
              background: `${activePortal.color}20`,
              border: `1.5px solid ${activePortal.color}50`,
            }}
          >
            {activePortal.icon}
          </span>
          <div className="flex flex-col">
            <span className="text-gray-400 text-[0.65rem] font-bold uppercase tracking-wider">
              பிரிவு / Switch Portal
            </span>
            <span className="text-gray-800 text-sm font-bold leading-tight">
              {activePortal.shortName}
            </span>
          </div>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-gray-500 text-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden mt-1.5 pl-2 border-l border-gray-200 space-y-1"
          >
            {PORTAL_LIST.map((portal) => {
              const isActive = selectedPortal === portal.id;
              return (
                <button
                  key={portal.id}
                  disabled={!portal.live}
                  onClick={() => handleSelect(portal)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-all text-left
                    ${portal.live ? 'cursor-pointer hover:bg-gray-100' : 'cursor-not-allowed opacity-50'}
                    ${isActive ? 'bg-gray-100' : ''}`}
                >
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center text-base flex-shrink-0"
                    style={{
                      background: `${portal.color}20`,
                      border: `1.5px solid ${portal.color}50`,
                    }}
                  >
                    {portal.icon}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-gray-800 text-sm font-semibold leading-tight">
                      {portal.shortName}
                    </span>
                    <span className="text-gray-400 text-xs text-nowrap truncate max-w-[120px]">
                      {portal.english}
                      {!portal.live && (
                        <span className="ml-1.5 text-yellow-500 text-[0.6rem]">Coming Soon</span>
                      )}
                    </span>
                  </span>
                  {isActive && (
                    <span
                      className="ml-auto w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: portal.color }}
                    />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);

  const { selectedPortal, setSelectedPortal } = usePortal();
  const activePortal = PORTAL_LIST.find((p) => p.id === selectedPortal) || null;

  const logoClickTimeoutRef = useRef(null);
  const portalDropdownRef = useRef(null);

  const { handleCallClick, CallConfirmationModal } = useCallConfirmation('+919943496744');
  const navigate = useNavigate();

  // Always takes the user to the Trust (Arakattalai) donate page
  const handleDonate = () => {
    setSelectedPortal(PORTALS.ARAKATTALAI);
    navigate('/donate');
    setIsOpen(false);
  };

  const handleLogoClick = () => {
    if (logoClickTimeoutRef.current) {
      clearTimeout(logoClickTimeoutRef.current);
      logoClickTimeoutRef.current = null;
    }
    setLogoClicks((prev) => {
      const next = prev + 1;
      if (next >= 5) {
        navigate('/admin/login');
        return 0;
      }
      logoClickTimeoutRef.current = setTimeout(() => {
        logoClickTimeoutRef.current = null;
        setLogoClicks(0);
      }, 2000);
      return next;
    });
  };

  useEffect(() => {
    if (!portalOpen) return;
    const handler = (e) => {
      if (portalDropdownRef.current && !portalDropdownRef.current.contains(e.target)) {
        setPortalOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [portalOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = selectedPortal === PORTALS.ILAKKIYA
    ? [
      { label: 'Home', id: 'home' },
      { label: 'About', id: 'about' },
      { label: 'Publications', id: 'ilakkiya/publications' },
      { label: 'Programs', id: 'ilakkiya/programs' },
      { label: 'Membership', id: 'ilakkiya/membership' },
      { label: 'Contact', id: 'contact' },
    ]
    : selectedPortal === PORTALS.MAKKAL_IYAKKAM
      ? [
        { label: 'Home', id: 'home' },
        { label: 'செயல்பாடுகள்', id: 'makkaliyakkam/activities' },
        { label: 'ஆதரவாளராக இணைக', id: 'makkaliyakkam/join' },
        { label: 'சாதனையாளர்கள் பதிவு', id: 'makkaliyakkam/nominations' },
      ]
      : selectedPortal === PORTALS.MAADHA_ITHAL
        ? [
          { label: 'Home', id: 'home' },
          { label: 'இதழ்கள்', id: 'maadha/issues' },
          { label: 'எங்களைப் பற்றி', id: 'maadha/about' },
          { label: 'தொடர்பு', id: 'maadha/contact' },
        ]
        : selectedPortal === PORTALS.KALAI_KALACHARAM
          ? [
            { label: 'Home', id: 'home' },
            { label: 'நிகழ்வுகள்', id: 'kalai/events' },
            { label: 'கலை வகைகள்', id: 'kalai/artforms' },
            { label: 'படக்காட்சி', id: 'kalai/gallery' },
          ]
          : selectedPortal === PORTALS.PADHIPAGAM
            ? [
              { label: 'Home', id: 'home' },
              { label: 'நூல்கள்', id: 'padhipagam/books' },
              { label: 'About', id: 'about' },
              { label: 'Contact', id: 'contact' },
            ]
            : [
              { label: 'Home', id: 'home' },
              { label: 'About', id: 'about' },
              { label: 'Services', id: 'services' },
              { label: 'Gallery', id: 'gallery' },
              { label: 'Contact', id: 'contact' },
            ];

  const handleClick = (id) => {
    if (id === 'home') navigate('/');
    else navigate(`/${id}`);
    setIsOpen(false);
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
    hover: { scale: 1.07, color: '#0ea5e9' },
  };

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 overflow-visible ${scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200'
          : 'bg-white/90 backdrop-blur-sm'
          }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 lg:px-8 h-20 relative overflow-visible">

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={handleLogoClick}
              className="block p-0 m-0 border-0 bg-transparent cursor-pointer focus:outline-none focus:ring-0 leading-[0]"
              aria-label="Tamil Andhathi"
            >
              <img
                src="/assets/images/logo_1.png"
                alt="Tamil Andhathi"
                className="w-24 h-28 object-contain -ml-8 lg:-ml-10 block"
              />
            </button>

            <div className="relative" ref={portalDropdownRef}>
              <button
                type="button"
                id="portal-switcher-btn"
                onClick={() => setPortalOpen((v) => !v)}
                className="focus:outline-none group relative flex items-center gap-1"
                aria-label="Switch Portal"
                title="Switch Portal / பிரிவு மாற்றவும்"
              >
                <div className="flex flex-col items-center">
                  <img
                    src="/assets/images/t_a_text.png"
                    alt="Tamil Andhathi Text"
                    className="w-60 h-auto object-contain -ml-7 -mt-7"
                  />
                  <AnimatePresence mode="wait">
                    {activePortal && (
                      <motion.span
                        key={activePortal.id}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="-ml-1 px-3 py-0.5 rounded text-white font-bold"
                        style={{
                          background: activePortal.color,
                          fontSize: '0.7rem',
                          marginTop: '-60px',
                          boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
                          zIndex: 1
                        }}
                      >
                        {activePortal.shortName}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                <motion.div
                  animate={{ opacity: portalOpen ? 1 : 0.4, scale: portalOpen ? 1.1 : 1 }}
                  whileHover={{ opacity: 1, scale: 1.15 }}
                  transition={{ duration: 0.2 }}
                  className="mt-1 flex-shrink-0"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect x="2" y="2" width="6" height="6" rx="1.5" fill={portalOpen ? '#1565c0' : '#64748b'} />
                    <rect x="12" y="2" width="6" height="6" rx="1.5" fill={portalOpen ? '#2e7d32' : '#64748b'} />
                    <rect x="2" y="12" width="6" height="6" rx="1.5" fill={portalOpen ? '#7b4f1c' : '#64748b'} />
                    <rect x="12" y="12" width="6" height="6" rx="1.5" fill={portalOpen ? '#c62828' : '#64748b'} />
                  </svg>
                </motion.div>
              </button>
              <AnimatePresence>
                {portalOpen && <PortalDropdown onClose={() => setPortalOpen(false)} />}
              </AnimatePresence>
            </div>
          </div>

          <ul className="hidden lg:flex space-x-4 xl:space-x-6 flex-1 justify-center px-4">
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
                  className="text-gray-800 font-medium px-2 py-2 hover:text-teal-600 transition-colors whitespace-nowrap"
                >
                  {label}
                </button>
              </motion.li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <motion.button
              onClick={() => window.dispatchEvent(new CustomEvent("open-event-2026-modal"))}
              className="px-4 py-2 rounded-full font-bold text-xs bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-600 text-white shadow-md hover:shadow-lg flex items-center gap-1.5 active:scale-95 transition-all border border-orange-300/40"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>🎨</span>
              <span>ஓவியப் போட்டி 2026</span>
            </motion.button>

            <motion.button
              onClick={handleDonate}
              className="px-5 py-2 rounded-full font-medium text-xs sm:text-sm bg-red-50 border border-red-300 text-red-600 hover:bg-red-100 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Donate
            </motion.button>

            <motion.button
              onClick={handleCallClick}
              className="px-5 py-2 bg-gradient-to-r from-teal-600 to-teal-700 text-white font-medium text-xs sm:text-sm rounded-full shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Reach Out
            </motion.button>

            <img
              src="/assets/images/ngo.png"
              alt="NGO Logo"
              className="w-12 h-12 object-contain rounded-full border border-white/20 shadow-sm"
            />
          </div>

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
            <img src="/assets/images/ngo.png" alt="NGO Logo" className="w-10 h-10 object-contain rounded-full" />
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-white/95 backdrop-blur-md shadow-md overflow-y-auto max-h-[calc(100vh-80px)] custom-scrollbar"
            >
              <ul className="flex flex-col p-4 pb-8 space-y-2">
                <button
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent("open-event-2026-modal"));
                    setIsOpen(false);
                  }}
                  className="w-full px-5 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-600 text-white shadow-md flex items-center justify-center gap-2"
                >
                  <span>🎨</span>
                  <span>சுதந்திர தின ஓவியப் போட்டி 2026</span>
                </button>
                {menuItems.map(({ label, id }) => (
                  <li key={id}>
                    <button
                      onClick={() => handleClick(id)}
                      className="block w-full text-left px-4 py-3 text-gray-800 font-medium rounded-lg hover:bg-teal-50"
                    >
                      {label}
                    </button>
                  </li>
                ))}
                <li><MobilePortalSwitcher onClose={() => setIsOpen(false)} /></li>
                <button
                  onClick={handleDonate}
                  className="w-full px-6 py-3 rounded-full font-medium bg-red-50 border border-red-300 text-red-600"
                >
                  Donate
                </button>
                <button
                  onClick={handleCallClick}
                  className="w-full px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 text-white font-medium rounded-full"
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
