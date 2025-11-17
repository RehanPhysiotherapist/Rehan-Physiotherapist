
import React from 'react';

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface TeamMember {
  image?: string;
  name: string;
  title: string;
  bio: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  location: string;
}
