
import React from 'react';
import { Testimonial } from '../types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <div className="bg-brand-dark p-8 rounded-sm border border-brand-accent/20">
      <blockquote className="text-lg italic text-brand-light/90 border-l-4 border-brand-accent pl-6">
        "{testimonial.quote}"
      </blockquote>
      <p className="text-right mt-4 font-bold text-brand-accent">- {testimonial.author}</p>
    </div>
  );
};

export default TestimonialCard;
