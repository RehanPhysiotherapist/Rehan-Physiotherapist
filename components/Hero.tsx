import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="h-screen flex items-center justify-center bg-white"
    >
      <div className="text-center text-gray-900 px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 leading-tight">
          Rediscover Movement, Reclaim Your Life.
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-8 font-light text-gray-700">
          Personalized physiotherapy and rehabilitation programs designed to help you achieve your peak performance and live pain-free.
        </p>
        <a 
          href="#contact" 
          className="bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-cyan-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Book a Consultation
        </a>
      </div>
    </section>
  );
};

export default Hero;