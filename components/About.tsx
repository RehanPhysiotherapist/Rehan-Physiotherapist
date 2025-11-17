
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Physiotherapist assisting a patient" 
              className="rounded-xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">About Our Center</h2>
            <div className="mb-6 w-24 h-1 bg-cyan-600"></div>
            <p className="text-gray-600 mb-4 text-lg">
              At Rehan Physiotherapist, our mission is to provide the highest quality of patient care, combining evidence-based practices with a compassionate, personalized approach. We are dedicated to helping you overcome physical challenges and achieve your wellness goals.
            </p>
            <p className="text-gray-600 mb-6">
              Our state-of-the-art facility is equipped with the latest technology, and our team of certified professionals is committed to continuous learning to ensure you receive the most effective treatments available. We believe in empowering our patients through education and active participation in their recovery process.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center">
                <svg className="w-5 h-5 text-cyan-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Patient-Centered Care
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-cyan-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Evidence-Based Treatments
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-cyan-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Holistic Approach to Wellness
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
