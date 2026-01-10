import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import StepIntoDream from './components/StepIntoDream';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';
import StatsSection from './components/StatsSection';
import ServiceDetails from './components/ServiceDetails'; 
import Gallery from './components/Gallery';
import ScrollToTop from './components/ScrollToTop';
import Services from './components/Services';
import Contact from './components/Contact';
import Donate from './components/Donate';

function AppContent() {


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
              <Gallery />
              
            </>
          }
        />

<Route path="/services/:slug" element={<ServiceDetails />} />
        <Route path='/services' element={<Services />} />
        <Route path='/about' element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/donate" element={<Donate />} />




      </Routes>
     <Footer />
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
