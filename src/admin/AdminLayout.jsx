import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_logged_in");
    navigate("/admin/login");
  };

  useEffect(() => {
    const originalFetch = window.fetch;
    window.fetch = async (...args) => {
      let response;
      try {
        response = await originalFetch(...args);
      } catch (networkError) {
        // Re-throw network errors so callers can handle them
        throw networkError;
      }
      try {
        const url = typeof args[0] === "string" ? args[0] : args[0]?.url || "";
        if (response.status === 401 && url.includes("/admin")) {
          setSessionExpired(true);
        }
      } catch {
        // ignore header-reading errors
      }
      return response;
    };
    return () => {
      window.fetch = originalFetch;
    };
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) return;
    const timer = setTimeout(() => {
      setSessionExpired(true);
    }, 30 * 60 * 1000);
    return () => clearTimeout(timer);
  }, []);

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${isActive
      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30"
      : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
    }`;

  const [openSections, setOpenSections] = useState({ arakattalai: true, ilakkiya: false, padhipagam: false, makkaliyakkam: false, maadhaIdhal: false });
  const toggleSection = (s) => setOpenSections(prev => ({ ...prev, [s]: !prev[s] }));

  const sectionHeader = (title, id) => (
    <button
      onClick={() => toggleSection(id)}
      className="w-full flex items-center justify-between px-2 py-2 text-[11px] uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
    >
      <span>{title}</span>
      <svg className={`w-3 h-3 transition-transform ${openSections[id] ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur border-b px-4 py-1 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src="/assets/images/logo_1.png"
            alt="Tamil Andhathi"
            className="w-16 h-16 object-contain -ml-1"
          />
          <img
            src="/assets/images/t_a_text.png"
            alt="Tamil Andhathi Text"
            className="w-40 h-auto object-contain -ml-3"
          />
        </div>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="p-2 rounded-lg text-slate-800 hover:bg-slate-100 transition"
          aria-label="Toggle menu"
        >
          {!isOpen ? (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          ) : (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className="flex">
        <aside
          className={`w-64 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white flex flex-col p-6 shadow-2xl shadow-slate-900/40 fixed top-0 left-0 h-screen z-50 transform transition-transform duration-200 border-r border-slate-800/60 ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
            }`}
        >
          <div className="mb-8">
            <div className="flex items-center gap-1">
              <img
                src="/assets/images/logo_1.png"
                alt="Tamil Andhathi"
                className="w-16 h-20 object-contain -ml-4"
              />
              <img
                src="/assets/images/t_a_text.png"
                alt="Tamil Andhathi Text"
                className="w-48 h-auto object-contain -ml-6 mt-1"
              />
            </div>
          </div>

          <nav className="space-y-6 overflow-y-auto pr-2 pb-20 custom-scrollbar">
            <div className="space-y-2">
              {sectionHeader("அறக்கட்டளை (Arakattalai)", "arakattalai")}
              <motion.div animate={{ height: openSections.arakattalai ? "auto" : 0, opacity: openSections.arakattalai ? 1 : 0 }} className="overflow-hidden space-y-1">
                <NavLink onClick={() => setIsOpen(false)} to="/admin/dashboard" className={navClass}>Dashboard</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/payments" className={navClass}>Payments</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/plans" className={navClass}>Plans</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/subscriptions" className={navClass}>Subscriptions</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/donations" className={navClass}>General Donations</NavLink>
              </motion.div>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-800/80">
              {sectionHeader("இலக்கிய அமைப்பு (Ilakkiya)", "ilakkiya")}
              <motion.div animate={{ height: openSections.ilakkiya ? "auto" : 0, opacity: openSections.ilakkiya ? 1 : 0 }} className="overflow-hidden space-y-1">
                <NavLink onClick={() => setIsOpen(false)} to="/admin/publications" className={navClass}>Manage Publications</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/ilakkiya-awards" className={navClass}>Manage Awards</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/ilakkiya-members" className={navClass}>Manage Members</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/ilakkiya-payments" className={navClass}>Payments</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/ilakkiya-plans" className={navClass}>Plans</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/ilakkiya-subscriptions" className={navClass}>Subscriptions</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/ilakkiya-donations" className={navClass}>General Donations</NavLink>
              </motion.div>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-800/80">
              {sectionHeader("பதிப்பகம் (Padhipagam)", "padhipagam")}
              <motion.div animate={{ height: openSections.padhipagam ? "auto" : 0, opacity: openSections.padhipagam ? 1 : 0 }} className="overflow-hidden space-y-1">
                <NavLink onClick={() => setIsOpen(false)} to="/admin/padhipagam-books" className={navClass}>📚 Manage Books</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/padhipagam-orders" className={navClass}>🛍️ Orders</NavLink>
              </motion.div>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-800/80">
              {sectionHeader("மக்கள் இயக்கம் (Makkal Iyakkam)", "makkaliyakkam")}
              <motion.div animate={{ height: openSections.makkaliyakkam ? "auto" : 0, opacity: openSections.makkaliyakkam ? 1 : 0 }} className="overflow-hidden space-y-1">
                <NavLink onClick={() => setIsOpen(false)} to="/admin/makkaliyakkam-members" className={navClass}>👥 Manage Members</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/ilakkiya-nominations" className={navClass}>🏆 Manage Nominations</NavLink>
              </motion.div>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-800/80">
              {sectionHeader("மாத இதழ் (Monthly Newsletter)", "maadhaIdhal")}
              <motion.div animate={{ height: openSections.maadhaIdhal ? "auto" : 0, opacity: openSections.maadhaIdhal ? 1 : 0 }} className="overflow-hidden space-y-1">
                <NavLink onClick={() => setIsOpen(false)} to="/admin/newsletters" className={navClass}>📰 Manage Newsletters</NavLink>
                <NavLink onClick={() => setIsOpen(false)} to="/admin/maadha-idhal-sandha" className={navClass}>📋 Sandha Subscribers</NavLink>
              </motion.div>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-800/80">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 px-2">Account</p>
              <button type="button" onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-red-500/10 hover:text-red-400 transition-all">
                Logout
              </button>
            </div>
          </nav>
        </aside>

        <main className="flex-1 p-6 md:p-8 pt-20 md:pt-8 md:ml-64 overflow-y-auto min-h-screen">
          <Outlet />
        </main>
      </div>

      {sessionExpired && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl border border-slate-100 text-center">
            <h3 className="text-lg font-bold text-slate-900">Session expired</h3>
            <p className="text-sm text-slate-500 mt-2">
              Please login again to continue.
            </p>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-4 w-full rounded-xl bg-slate-900 text-white py-2.5 font-semibold shadow hover:bg-slate-800"
            >
              Go to Login
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
