import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Footer from './components/Footer';
import ContactPanel from './components/ContactPanel';
import CursorGlow from './components/CursorGlow';
import './App.css';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const toggleContact = () => {
    setIsContactOpen(!isContactOpen);
  };

  return (
    <>
      <CursorGlow />
      <div className="bg-cinematic"></div>
      <Navbar onContactClick={toggleContact} />
      <ContactPanel isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <main>
        <Hero />
        <About />
      </main>
      <Footer />
    </>
  );
}

export default App;
