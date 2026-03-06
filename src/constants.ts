import { ResumeData } from './types';

export const sampleResumeData: ResumeData = {
  personalInfo: {
    fullName: 'Jane Doe',
    profilePhoto: '',
    email: 'jane.doe@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Tech Lane, San Francisco, CA',
    linkedin: 'https://linkedin.com/in/janedoe',
  },
  summary: 'A highly motivated and detail-oriented Software Engineer with 5+ years of experience in full-stack web development. Proven ability to build scalable, performant applications and lead cross-functional teams to deliver high-quality software solutions.',
  education: [
    {
      id: 'edu-1',
      degree: 'B.S. in Computer Science',
      institute: 'University of California, Berkeley',
      year: '2015 - 2019',
      grade: '3.8 GPA',
    },
  ],
  skills: [
    { id: 'skill-1', name: 'JavaScript (ES6+)' },
    { id: 'skill-2', name: 'TypeScript' },
    { id: 'skill-3', name: 'React & Redux' },
    { id: 'skill-4', name: 'Node.js & Express' },
    { id: 'skill-5', name: 'PostgreSQL' },
    { id: 'skill-6', name: 'Docker & CI/CD' },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Tech Innovators Inc.',
      jobTitle: 'Senior Frontend Engineer',
      duration: 'Jan 2021 - Present',
      description: 'Lead the frontend development of a high-traffic SaaS platform. Architected scalable React components, improved performance by 30%, and mentored junior developers.',
    },
    {
      id: 'exp-2',
      company: 'Web Solutions LLC',
      jobTitle: 'Full Stack Developer',
      duration: 'Jun 2019 - Dec 2020',
      description: 'Developed and maintained robust RESTful APIs using Node.js and Express. Integrated third-party payment gateways and built responsive user interfaces.',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'E-commerce Platform',
      technologies: 'React, Node.js, MongoDB, Stripe',
      description: 'Built a fully functional e-commerce platform with user authentication, product catalog, shopping cart, and secure checkout process.',
    },
    {
      id: 'proj-2',
      title: 'Real-time Chat App',
      technologies: 'Vue.js, Firebase, WebSockets',
      description: 'Developed a real-time messaging application supporting private and group chats, read receipts, and file sharing.',
    },
  ],
  certifications: [
    { id: 'cert-1', name: 'AWS Certified Solutions Architect - Associate' },
    { id: 'cert-2', name: 'Google Professional Cloud Developer' },
  ],
};

export const emptyResumeData: ResumeData = {
  personalInfo: {
    fullName: '',
    profilePhoto: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
  },
  summary: '',
  education: [],
  skills: [],
  experience: [],
  projects: [],
  certifications: [],
};
