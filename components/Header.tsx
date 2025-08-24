
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-dark shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="flex items-center">
          <img src="https://i.ibb.co/nqZWtZsc/Whisk-9d81a793a4.jpg" alt="Whisk Logo" className="h-12 w-12 rounded-full" />
          <span className="ml-4 text-2xl font-serif tracking-wider">WHISK</span>
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#about" className="hover:text-brand-accent transition-colors duration-300">About</a>
          <a href="#services" className="hover:text-brand-accent transition-colors duration-300">Services</a>
          <a href="#gallery" className="hover:text-brand-accent transition-colors duration-300">Gallery</a>
          <a href="#contact" className="hover:text-brand-accent transition-colors duration-300">Contact</a>
        </nav>
        <a href="#contact" className="hidden md:block bg-brand-accent text-brand-dark font-bold py-2 px-6 rounded-sm hover:bg-brand-accent-dark transition-colors duration-300">
          Book Now
        </a>
      </div>
    </header>
  );
};

export default Header;
