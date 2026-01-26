
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Events from './components/Events';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FireworksMenu from './components/FireworksMenu';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'products', 'menu', 'events', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-[#00F5FF] selection:text-black">
      <Header activeSection={activeSection} />
      <main className="flex-grow">
        <section id="home"><Hero /></section>
        <section id="about"><About /></section>
        <section id="products"><Products /></section>
        <section id="menu"><FireworksMenu /></section>
        <section id="events"><Events /></section>
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
