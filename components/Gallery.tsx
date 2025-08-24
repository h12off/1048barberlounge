
import React from 'react';

const images = [
  'https://picsum.photos/seed/gallery1/500/500',
  'https://picsum.photos/seed/gallery2/500/700',
  'https://picsum.photos/seed/gallery3/500/500',
  'https://picsum.photos/seed/gallery4/500/700',
  'https://picsum.photos/seed/gallery5/500/700',
  'https://picsum.photos/seed/gallery6/500/500',
  'https://picsum.photos/seed/gallery7/500/700',
  'https://picsum.photos/seed/gallery8/500/500',
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 md:py-32 bg-brand-light text-brand-dark">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-serif mb-12">Our Work</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-sm">
              <img 
                src={src} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500 ease-in-out"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
