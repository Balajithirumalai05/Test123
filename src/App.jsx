import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import StepIntoDream from "./components/StepIntoDream";
import HeroSection from "./components/HeroSection";
import Footer from "./components/Footer";
import StatsSection from "./components/StatsSection";
import ServiceDetails from "./components/ServiceDetails";
import Gallery from "./components/Gallery";
import ScrollToTop from "./components/ScrollToTop";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Donate from "./components/Donate";

// ADMIN IMPORTS
import AdminLogin from "./admin/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import Plans from "./admin/Plans";
import Subscriptions from "./admin/Subscriptions";
import OneTimeDonations from "./admin/OneTimeDonations";
import AdminDashboard from "./admin/AdminDashboard";
import Payments from "./admin/Payments";

function AdminRoute({ children }) {
  const hasToken = Boolean(localStorage.getItem("admin_token"));
  const legacyLoggedIn = localStorage.getItem("admin_logged_in") === "true";
  const isLoggedIn = hasToken || legacyLoggedIn;
  return isLoggedIn ? children : <Navigate to="/admin/login" />;
}

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {/* Hide Navbar on admin pages */}
      {!isAdminRoute && <Navbar />}
      <ScrollToTop />

      <Routes>
        {/* PUBLIC WEBSITE ROUTES */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <HeroSection />
              <StatsSection />
              <Gallery />
            </>
          }
        />

        <Route path="/services/:slug" element={<ServiceDetails />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/donate" element={<Donate />} />

        {/* ================= ADMIN ROUTES ================= */}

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
          <Route path="donations" element={<OneTimeDonations />} />
        </Route>
      </Routes>

      {/* Hide Footer on admin pages */}
      {!isAdminRoute && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
