
import React from 'react';
import type { Service } from '../types';
import { DumbbellIcon } from './icons/DumbbellIcon';
import { HeartPulseIcon } from './icons/HeartPulseIcon';
import { UserCheckIcon } from './icons/UserCheckIcon';
import { BoneIcon } from './icons/BoneIcon';
import { BrainIcon } from './icons/BrainIcon';
import { PersonStandingIcon } from './icons/PersonStandingIcon';
import { BloodDropIcon } from './icons/BloodDropIcon';
import { LeafIcon } from './icons/LeafIcon';
import { NeedleIcon } from './icons/NeedleIcon';
import { LungsIcon } from './icons/LungsIcon';

const services: Service[] = [
  {
    icon: <DumbbellIcon className="h-10 w-10 text-cyan-600" />,
    title: 'Sports Injury Rehab',
    description: 'Specialized programs to help athletes recover from injuries and return to their sport stronger than before.',
  },
  {
    icon: <HeartPulseIcon className="h-10 w-10 text-cyan-600" />,
    title: 'Post-Surgical Rehab',
    description: 'Structured rehabilitation to restore mobility, strength, and function after surgical procedures.',
  },
  {
    icon: <UserCheckIcon className="h-10 w-10 text-cyan-600" />,
    title: 'Manual Therapy',
    description: 'Hands-on techniques including joint mobilization and soft tissue work to relieve pain and improve movement.',
  },
  {
    icon: <BoneIcon className="h-10 w-10 text-cyan-600" />,
    title: 'Orthopedic Physiotherapy',
    description: 'Treatment for musculoskeletal conditions affecting bones, joints, ligaments, tendons, and muscles.',
  },
  {
    icon: <BrainIcon className="h-10 w-10 text-cyan-600" />,
    title: 'Neurological Rehab',
    description: 'Therapy for individuals with neurological disorders like stroke, MS, or Parkinson\'s to enhance quality of life.',
  },
  {
    icon: <PersonStandingIcon className="h-10 w-10 text-cyan-600" />,
    title: 'Postural Correction',
    description: 'Assessment and treatment plans to correct postural imbalances, reducing strain and preventing future injuries.',
  },
  {
    icon: <BloodDropIcon className="h-10 w-10 text-cyan-600" />,
    title: 'Toxic Blood Removal (Hijama)',
    description: 'A traditional cupping therapy to remove toxins from the body, promoting healing, and improving overall wellness.',
  },
  {
    icon: <LeafIcon className="h-10 w-10 text-cyan-600" />,
    title: 'Mind Relaxing (Moxacation)',
    description: 'A traditional therapy using moxa wool to warm meridian points, promoting relaxation, reducing stress, and improving energy flow.',
  },
  {
    icon: <NeedleIcon className="h-10 w-10 text-cyan-600" />,
    title: 'Needling',
    description: 'A modern treatment for muscular pain using fine filament needles to release trigger points and relieve tension.',
  },
  {
    icon: <LungsIcon className="h-10 w-10 text-cyan-600" />,
    title: 'Cupping + Chest Therapy',
    description: 'A dual therapy combining cupping to release muscle tension and chest physiotherapy to improve respiratory function.',
  },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
    <div className="mb-4">{service.icon}</div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
    <p className="text-gray-600">{service.description}</p>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Our Specialized Services</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">We offer a wide range of services to meet your specific needs and help you on your journey to recovery.</p>
          <div className="mt-4 w-24 h-1 bg-cyan-600 mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
