
import React from 'react';
import type { TeamMember } from '../types';

const teamMembers: TeamMember[] = [
  {
    name: 'Syed Rehan Ahmed',
    title: 'Lead Physiotherapist, DPT',
    bio: 'As the Lead Physiotherapist, Syed Rehan Ahmed brings a wealth of experience in treating a wide range of conditions. He is dedicated to creating personalized treatment plans that empower patients on their journey to recovery and optimal health.',
  },
];

const TeamMemberCard: React.FC<{ member: TeamMember }> = ({ member }) => (
  <div className="bg-white rounded-xl shadow-lg p-8 text-center">
    <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
    <p className="text-cyan-600 font-semibold mb-2">{member.title}</p>
    <p className="text-gray-600 text-sm">{member.bio}</p>
  </div>
);

const Team: React.FC = () => {
  return (
    <section id="team" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Meet Our Lead Physiotherapist</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Our highly skilled and compassionate professional is here to guide you.</p>
          <div className="mt-4 w-24 h-1 bg-cyan-600 mx-auto"></div>
        </div>
        <div className="flex justify-center">
          <div className="w-full max-w-sm">
            {teamMembers.map((member, index) => (
              <TeamMemberCard key={index} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
