
import React from 'react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/barber/1920/1080')" }}>
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative z-10 px-6">
        <h1 className="text-5xl md:text-7xl font-serif text-brand-light tracking-wide mb-4">
          Classic Cuts, Modern Style
        </h1>
        <p className="text-lg md:text-xl text-brand-accent max-w-2xl mx-auto mb-8">
          Experience timeless grooming with a contemporary edge. Precision, passion, and perfection in every cut.
        </p>
        <Button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
          Book an Appointment
        </Button>
      </div>
    </section>
  );
};

export default Hero;
