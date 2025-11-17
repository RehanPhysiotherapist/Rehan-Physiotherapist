import React from 'react';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    quote: "The team at Rehan Physiotherapist is incredible. After my knee surgery, I thought I'd never run again. They got me back on the track, stronger than ever. I'm so grateful!",
    name: 'Sarah Ali Khan',
    location: 'Marathon Runner',
  },
  {
    quote: "I suffered from chronic back pain for years. The personalized treatment plan and manual therapy I received here made a world of difference. I can finally enjoy my daily activities pain-free.",
    name: 'Sujoy Bhattacharjee',
    location: 'Office Worker',
  },
  {
    quote: "Professional, knowledgeable, and genuinely caring. They don't just treat the injury; they treat the person. I highly recommend Rehan Physiotherapist to anyone in need of physical therapy.",
    name: 'Amanda Chen',
    location: 'Yoga Instructor',
  },
];

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
  </svg>
);

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="bg-cyan-700 text-white p-8 rounded-xl shadow-lg flex flex-col h-full">
    <div className="flex mb-4">
      {[...Array(5)].map((_, i) => (
        <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
      ))}
    </div>
    <p className="italic mb-6 flex-grow">"{testimonial.quote}"</p>
    <div>
      <p className="font-bold text-lg">{testimonial.name}</p>
      <p className="text-cyan-100">{testimonial.location}</p>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20" style={{ backgroundImage: "url('https://picsum.photos/1600/900?image=1018')", backgroundAttachment: 'fixed', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-cyan-900/80"></div>
        <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">What Our Patients Say</h2>
            <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">Real stories from people we've helped on their path to recovery.</p>
            <div className="mt-4 w-24 h-1 bg-yellow-400 mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} testimonial={testimonial} />
            ))}
            </div>
        </div>
    </section>
  );
};

export default Testimonials;
