
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-brand-light text-brand-dark">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/seed/shop/600/700" 
              alt="Inside Whisk Barber Shop" 
              className="rounded-sm shadow-2xl w-full"
            />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl font-serif mb-6">Our Story</h2>
            <p className="text-lg mb-4 leading-relaxed">
              Founded on the principles of traditional barbering, Whisk combines age-old techniques with modern sensibilities. We believe a haircut is more than just a service; it's a craft, an experience, and a moment of relaxation.
            </p>
            <p className="text-lg leading-relaxed">
              Our master barbers are dedicated to their art, ensuring every client receives a personalized consultation and a cut that perfectly suits their style and personality. Step into our shop, relax with a complimentary drink, and leave looking and feeling your absolute best.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
