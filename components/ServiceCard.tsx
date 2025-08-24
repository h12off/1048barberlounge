
import React from 'react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="bg-brand-dark border border-brand-accent/20 p-8 rounded-sm text-center transform hover:-translate-y-2 transition-transform duration-300 ease-in-out">
      <h3 className="text-2xl font-serif text-brand-accent mb-3">{service.name}</h3>
      <p className="text-brand-light/80 mb-4 flex-grow">{service.description}</p>
      <div className="text-3xl font-serif text-brand-accent mt-auto">{service.price}</div>
    </div>
  );
};

export default ServiceCard;
