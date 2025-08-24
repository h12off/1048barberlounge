
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-brand-light text-brand-dark">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h2 className="text-4xl font-serif mb-4">Book Your Appointment</h2>
          <p className="text-lg text-brand-dark/70 max-w-2xl mx-auto mb-12">
            Ready for the best haircut of your life? Give us a call or stop by the shop.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2 bg-white p-8 rounded-sm shadow-xl">
            <h3 className="text-2xl font-serif mb-6">Contact & Hours</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <svg className="w-6 h-6 mr-4 mt-1 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <span>123 Cutting Edge Lane,<br/>Styleville, ST 12345</span>
              </div>
              <div className="flex items-center">
                 <svg className="w-6 h-6 mr-4 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <span>(123) 456-7890</span>
              </div>
              <div className="flex items-start">
                <svg className="w-6 h-6 mr-4 mt-1 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <div>
                  <strong>Mon - Fri:</strong> 9am - 7pm<br/>
                  <strong>Saturday:</strong> 9am - 5pm<br/>
                  <strong>Sunday:</strong> Closed
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 h-80 lg:h-auto rounded-sm overflow-hidden shadow-xl">
            <img src="https://picsum.photos/seed/map/800/600" alt="Map to the barbershop" className="w-full h-full object-cover"/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
