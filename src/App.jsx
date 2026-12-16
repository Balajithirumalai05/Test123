import React, { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import StepIntoDream from "./components/StepIntoDream";
import HeroSection from "./components/HeroSection";
import Footer from "./components/Footer";
import PortalFooter from "./components/PortalFooter";
import StatsSection from "./components/StatsSection";
import ServiceDetails from "./components/ServiceDetails";
import Gallery from "./components/Gallery";
import OpeningCeremony from "./components/OpeningCeremony";
import ScrollToTop from "./components/ScrollToTop";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Donate from "./components/Donate";

// Portal selection modal + context
import PortalSelectionModal from "./components/PortalSelectionModal";
import EventRegistrationModal from "./components/EventRegistrationModal";
import EventFloatingButton from "./components/EventFloatingButton";
import { PortalProvider, usePortal, PORTALS } from "./context/PortalContext";

// LAZY LOAD ILAKKIYA PORTAL
const IlakkiyaHero = lazy(() => import("./components/ilakkiya/IlakkiyaHero"));
const IlakkiyaAbout = lazy(() => import("./components/ilakkiya/IlakkiyaAbout"));
const IlakkiyaPrograms = lazy(() => import("./components/ilakkiya/IlakkiyaPrograms"));
const IlakkiyaMembership = lazy(() => import("./components/ilakkiya/IlakkiyaMembership"));
const IlakkiyaPublications = lazy(() => import("./components/ilakkiya/PublicationGallery"));
const IlakkiyaAwards = lazy(() => import("./components/ilakkiya/IlakkiyaAwards"));
const IlakkiyaDonate = lazy(() => import("./components/ilakkiya/IlakkiyaDonate"));
const IlakkiyaContact = lazy(() => import("./components/ilakkiya/IlakkiyaContact"));

const MakkalIyakkamHero = lazy(() => import("./components/makkaliyakkam/MakkalIyakkamHero"));
const MakkalIyakkamNominations = lazy(() => import("./components/makkaliyakkam/MakkalIyakkamNominations"));
const MaadhaIdhal = lazy(() => import("./components/makkaliyakkam/MaadhaIdhal"));
const MaadhaIdhalHome = lazy(() => import("./components/makkaliyakkam/MaadhaIdhalHome"));
const MaadhaIdhalIdhalgal = lazy(() => import("./components/makkaliyakkam/MaadhaIdhalIdhalgal"));
const MaadhaIdhalAbout = lazy(() => import("./components/makkaliyakkam/MaadhaIdhalAbout"));
const MaadhaIdhalContact = lazy(() => import("./components/makkaliyakkam/MaadhaIdhalContact"));

// LAZY LOAD PADHIPAGAM PORTAL
const PadhipagamHero = lazy(() => import("./components/padhipagam/PadhipagamHero"));
const PadhipagamBooks = lazy(() => import("./components/padhipagam/PadhipagamBooks"));
const PadhipagamAbout = lazy(() => import("./components/padhipagam/PadhipagamAbout"));
const PadhipagamContact = lazy(() => import("./components/padhipagam/PadhipagamContact"));

// LAZY LOAD KALAI KALACHARAM PORTAL
const KalaiHero = lazy(() => import("./components/kalaikalacharam/KalaiHero"));
const KalaiEvents = lazy(() => import("./components/kalaikalacharam/KalaiEvents"));
const KalaiArtForms = lazy(() => import("./components/kalaikalacharam/KalaiArtForms"));
const KalaiGallery = lazy(() => import("./components/kalaikalacharam/KalaiGallery"));
const KalaiContact = lazy(() => import("./components/kalaikalacharam/KalaiContact"));

// LAZY LOAD ADMIN
const AdminLogin = lazy(() => import("./admin/AdminLogin"));
const AdminLayout = lazy(() => import("./admin/AdminLayout"));
const Plans = lazy(() => import("./admin/Plans"));
const Subscriptions = lazy(() => import("./admin/Subscriptions"));
const CancelledSubscriptions = lazy(() => import("./admin/CancelledSubscriptions"));
const OneTimeDonations = lazy(() => import("./admin/OneTimeDonations"));
const AdminDashboard = lazy(() => import("./admin/AdminDashboard"));
const Payments = lazy(() => import("./admin/Payments"));
const ManagePublications = lazy(() => import("./admin/ManagePublications"));
const ManageMembers = lazy(() => import("./admin/ManageMembers"));
const IlakkiyaPayments = lazy(() => import("./admin/IlakkiyaPayments"));
const ManageIlakkiyaDonations = lazy(() => import("./admin/ManageIlakkiyaDonations"));
const ManageIlakkiyaPlans = lazy(() => import("./admin/ManageIlakkiyaPlans"));
const ManageIlakkiyaSubscriptions = lazy(() => import("./admin/ManageIlakkiyaSubscriptions"));
const ManageIlakkiyaNominations = lazy(() => import("./admin/ManageIlakkiyaNominations"));
const ManageIlakkiyaAwards = lazy(() => import("./admin/ManageIlakkiyaAwards"));
const ManagePadhipagamBooks = lazy(() => import("./admin/ManagePadhipagamBooks"));
const ManagePadhipagamOrders = lazy(() => import("./admin/ManagePadhipagamOrders"));
const ManageMakkalIyakkamMembers = lazy(() => import("./admin/ManageMakkalIyakkamMembers"));
const ManageNewsletters = lazy(() => import("./admin/ManageNewsletters"));
const ManageMaadhaIdhalSandha = lazy(() => import("./admin/ManageMaadhaIdhalSandha"));

// Loading component
const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

// Scroll-to-section wrapper for Makkal Iyakkam sub-routes
function MakkalScrollTarget({ section }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      const el = document.getElementById(section);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
    return () => clearTimeout(timer);
  }, [section]);
  return <MakkalIyakkamHero />;
}

// Scroll-to-section wrapper for Kalai Kalacharam sub-routes
function KalaiScrollTarget({ section }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      const el = document.getElementById(section);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
    return () => clearTimeout(timer);
  }, [section]);
  return <KalaiHero />;
}

function AdminRoute({ children }) {
  const hasToken = Boolean(localStorage.getItem("admin_token"));
  const legacyLoggedIn = localStorage.getItem("admin_logged_in") === "true";
  const isLoggedIn = hasToken || legacyLoggedIn;
  return isLoggedIn ? children : <Navigate to="/admin/login" />;
}

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const { selectedPortal } = usePortal();

  // Show portal selection modal for non-admin routes when no portal is selected yet
  if (!isAdminRoute && selectedPortal === null) {
    return <PortalSelectionModal />;
  }

  // Arakattalai (Trust) portal — the existing full website
  if (!isAdminRoute && selectedPortal === PORTALS.ARAKATTALAI) {
    return (
      <>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <About />
                <HeroSection />
                <StatsSection />
                <OpeningCeremony />
              </>
            }
          />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/services/:slug" element={<ServiceDetails />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/donate" element={<Donate />} />
        </Routes>
        <Footer />
        <EventFloatingButton />
        <EventRegistrationModal />
      </>
    );
  }

  // Ilakkiya Amaippu portal
  if (!isAdminRoute && selectedPortal === PORTALS.ILAKKIYA) {
    return (
      <Suspense fallback={<PageLoader />}>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <IlakkiyaHero />
                <IlakkiyaPrograms limit={3} />
                <IlakkiyaAwards />
              </>
            }
          />
          <Route path="/about" element={<IlakkiyaAbout />} />
          <Route
            path="/ilakkiya/programs"
            element={
              <>
                <div className="pt-20">
                  <IlakkiyaPrograms />
                </div>
              </>
            }
          />
          <Route
            path="/ilakkiya/publications"
            element={
              <div className="pt-20">
                <IlakkiyaPublications />
              </div>
            }
          />
          <Route
            path="/ilakkiya/membership"
            element={
              <div className="pt-20">
                <IlakkiyaMembership />
              </div>
            }
          />
          <Route path="/contact" element={<IlakkiyaContact />} />
        </Routes>
        <PortalFooter />
        <EventFloatingButton />
        <EventRegistrationModal />
      </Suspense>
    );
  }

  // Makkal Iyakkam portal
  if (!isAdminRoute && selectedPortal === PORTALS.MAKKAL_IYAKKAM) {
    return (
      <Suspense fallback={<PageLoader />}>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<MakkalIyakkamHero />} />
          <Route path="/makkaliyakkam/about" element={<MakkalScrollTarget section="makkal-about" />} />
          <Route path="/makkaliyakkam/activities" element={<MakkalScrollTarget section="makkal-activities" />} />
          <Route path="/makkaliyakkam/join" element={<MakkalScrollTarget section="makkal-join" />} />
          <Route path="/makkaliyakkam/nominations" element={<MakkalIyakkamNominations />} />
        </Routes>
        <PortalFooter />
        <EventFloatingButton />
        <EventRegistrationModal />
      </Suspense>
    );
  }

  // Maadha Idhal portal (standalone)
  if (!isAdminRoute && selectedPortal === PORTALS.MAADHA_ITHAL) {
    return (
      <Suspense fallback={<PageLoader />}>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<MaadhaIdhalHome />} />
          <Route path="/maadha/issues" element={<div className="pt-20"><MaadhaIdhalIdhalgal /></div>} />
          <Route path="/maadha/about" element={<MaadhaIdhalAbout />} />
          <Route path="/maadha/contact" element={<MaadhaIdhalContact />} />
          {/* Legacy archive route */}
          <Route path="/maadha/archive" element={<MaadhaIdhal />} />
        </Routes>
        <PortalFooter />
        <EventFloatingButton />
        <EventRegistrationModal />
      </Suspense>
    );
  }

  // Kalai Kalacharam portal
  if (!isAdminRoute && selectedPortal === PORTALS.KALAI_KALACHARAM) {
    return (
      <Suspense fallback={<PageLoader />}>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<KalaiHero />} />
          <Route path="/kalai/about" element={<KalaiScrollTarget section="kalai-about" />} />
          <Route path="/kalai/activities" element={<KalaiScrollTarget section="kalai-activities" />} />
          <Route path="/kalai/join" element={<KalaiScrollTarget section="kalai-join" />} />
          <Route path="/kalai/events" element={<div className="pt-20"><KalaiEvents /></div>} />
          <Route path="/kalai/artforms" element={<div className="pt-20"><KalaiArtForms /></div>} />
          <Route path="/kalai/gallery" element={<div className="pt-20"><KalaiGallery /></div>} />
          <Route path="/contact" element={<KalaiContact />} />
        </Routes>
        <PortalFooter />
        <EventFloatingButton />
        <EventRegistrationModal />
      </Suspense>
    );
  }

  // Padhipagam portal
  if (!isAdminRoute && selectedPortal === PORTALS.PADHIPAGAM) {
    return (
      <Suspense fallback={<PageLoader />}>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <PadhipagamHero />
                <PadhipagamBooks />
              </>
            }
          />
          <Route path="/padhipagam/books" element={<PadhipagamBooks />} />
          <Route path="/about" element={<PadhipagamAbout />} />
          <Route path="/contact" element={<PadhipagamContact />} />
        </Routes>
        <PortalFooter />
        <EventFloatingButton />
        <EventRegistrationModal />
      </Suspense>
    );
  }

  // Admin routes
  return (
    <Suspense fallback={<PageLoader />}>
      <ScrollToTop />
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="payments" element={<Payments />} />
          <Route path="plans" element={<Plans />} />
          <Route path="subscriptions" element={<Subscriptions />} />
          <Route path="cancelled-subscriptions" element={<CancelledSubscriptions />} />
          <Route path="donations" element={<OneTimeDonations />} />
          <Route path="publications" element={<ManagePublications />} />
          <Route path="ilakkiya-members" element={<ManageMembers />} />
          <Route path="ilakkiya-payments" element={<IlakkiyaPayments />} />
          <Route path="ilakkiya-plans" element={<ManageIlakkiyaPlans />} />
          <Route path="ilakkiya-subscriptions" element={<ManageIlakkiyaSubscriptions />} />
          <Route path="ilakkiya-nominations" element={<ManageIlakkiyaNominations />} />
          <Route path="makkaliyakkam-members" element={<ManageMakkalIyakkamMembers />} />
          <Route path="ilakkiya-donations" element={<ManageIlakkiyaDonations />} />
          <Route path="ilakkiya-awards" element={<ManageIlakkiyaAwards />} />
          <Route path="padhipagam-books" element={<ManagePadhipagamBooks />} />
          <Route path="padhipagam-orders" element={<ManagePadhipagamOrders />} />
          <Route path="newsletters" element={<ManageNewsletters />} />
          <Route path="maadha-idhal-sandha" element={<ManageMaadhaIdhalSandha />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PortalProvider>
        <AppContent />
      </PortalProvider>
    </BrowserRouter>
  );
}
