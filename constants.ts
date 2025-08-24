
import { Service, Testimonial } from './types';

export const SERVICES_DATA: Service[] = [
  {
    name: 'Classic Haircut',
    description: 'A timeless cut tailored to your style, complete with a hot towel finish and straight razor neck shave.',
    price: '$40',
  },
  {
    name: 'Signature Shave',
    description: 'Experience the luxury of a traditional hot towel straight razor shave. Smooth, close, and refreshing.',
    price: '$45',
  },
  {
    name: 'Beard Trim & Shape',
    description: 'Expert sculpting and conditioning to keep your beard looking its best. Lined up with a straight razor.',
    price: '$25',
  },
  {
    name: 'The Full Service',
    description: 'The ultimate grooming experience. Includes our Classic Haircut and Signature Shave for a complete refresh.',
    price: '$80',
  },
  {
    name: 'Head Shave',
    description: 'A clean and smooth head shave using a straight razor and premium pre-shave oils and after-shave balms.',
    price: '$40',
  },
  {
    name: 'Kids Cut (Under 12)',
    description: 'A stylish and comfortable haircut experience for the young gentlemen.',
    price: '$30',
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    quote: "The best haircut I've ever had. The attention to detail is unmatched. I walked out feeling like a new man.",
    author: 'John D.',
  },
  {
    quote: 'Whisk is the only place I trust with my beard. The barbers are true artists and the atmosphere is fantastic.',
    author: 'Michael R.',
  },
  {
    quote: 'From the moment you walk in, you know you\'re in good hands. Professional, skilled, and incredibly welcoming.',
    author: 'David S.',
  },
];
