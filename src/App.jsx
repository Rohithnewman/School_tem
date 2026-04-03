import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TemplateProvider } from './context/TemplateContext';
import TemplateSelector from './components/TemplateSelector/TemplateSelector';
import Navbar from './components/Navbar/Navbar';
import AnnouncementsTicker from './components/AnnouncementsTicker/AnnouncementsTicker';
import Footer from './components/Footer/Footer';
import BackToTop from './components/BackToTop/BackToTop';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Events from './pages/Events/Events';
import Admissions from './pages/Admissions/Admissions';
import Teachers from './pages/Teachers/Teachers';
import Gallery from './pages/Gallery/Gallery';
import Academics from './pages/Academics/Academics';
import Facilities from './pages/Facilities/Facilities';
import Contact from './pages/Contact/Contact';
import Notices from './pages/Notices/Notices';
import Results from './pages/Results/Results';
import Activities from './pages/Activities/Activities';
import Disclosure from './pages/Disclosure/Disclosure';
import NotFound from './pages/NotFound';

function App() {
  return (
    <TemplateProvider>
      <BrowserRouter>
        <TemplateSelector />
        <Navbar />
        <AnnouncementsTicker />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/results" element={<Results />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/disclosure" element={<Disclosure />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <BackToTop />
        <WhatsAppButton />
      </BrowserRouter>
    </TemplateProvider>
  );
}

export default App;
