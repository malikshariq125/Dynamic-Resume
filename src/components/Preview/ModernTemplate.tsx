import React from 'react';
import { ResumeData } from '../../types';

interface Props {
  data: ResumeData;
  color?: string;
}

export const ModernTemplate: React.FC<Props> = ({ data, color = '#2563eb' }) => {
  return (
    <div className="flex w-full h-full bg-white text-gray-800 font-sans shadow-sm" style={{ minHeight: '1056px' }}>
      {/* Sidebar */}
      <div className="w-1/3 p-8 text-white" style={{ backgroundColor: color }}>
        {data.personalInfo.profilePhoto && (
          <div className="flex justify-center mb-6">
            <img
              src={data.personalInfo.profilePhoto}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-white/20"
            />
          </div>
        )}
        <h1 className="text-3xl font-bold mb-2 text-center">{data.personalInfo.fullName || 'Your Name'}</h1>
        
        <div className="mt-8 space-y-4 text-sm">
          <h2 className="text-lg font-semibold border-b border-white/30 pb-1 uppercase tracking-wider">Contact</h2>
          {data.personalInfo.email && <p>{data.personalInfo.email}</p>}
          {data.personalInfo.phone && <p>{data.personalInfo.phone}</p>}
          {data.personalInfo.address && <p>{data.personalInfo.address}</p>}
          {data.personalInfo.linkedin && <p className="break-all">{data.personalInfo.linkedin}</p>}
        </div>

        {data.skills.length > 0 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold border-b border-white/30 pb-1 uppercase tracking-wider mb-3">Skills</h2>
            <ul className="list-disc list-inside space-y-1 text-sm">
              {data.skills.map(s => <li key={s.id}>{s.name}</li>)}
            </ul>
          </div>
        )}

        {data.certifications.length > 0 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold border-b border-white/30 pb-1 uppercase tracking-wider mb-3">Certifications</h2>
            <ul className="list-disc list-inside space-y-1 text-sm">
              {data.certifications.map(c => <li key={c.id}>{c.name}</li>)}
            </ul>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-8 bg-white">
        {data.summary && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-2 uppercase tracking-wider text-gray-800" style={{ color }}>Profile</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{data.summary}</p>
          </div>
        )}

        {data.experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 uppercase tracking-wider text-gray-800" style={{ color }}>Experience</h2>
            <div className="space-y-4">
              {data.experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-semibold text-gray-800">{exp.jobTitle}</h3>
                    <span className="text-xs text-gray-500 font-medium">{exp.duration}</span>
                  </div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{exp.company}</p>
                  <p className="text-sm text-gray-600">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.education.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 uppercase tracking-wider text-gray-800" style={{ color }}>Education</h2>
            <div className="space-y-4">
              {data.education.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-semibold text-gray-800">{edu.degree}</h3>
                    <span className="text-xs text-gray-500 font-medium">{edu.year}</span>
                  </div>
                  <p className="text-sm text-gray-600">{edu.institute}</p>
                  <p className="text-sm text-gray-500">{edu.grade}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.projects.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 uppercase tracking-wider text-gray-800" style={{ color }}>Projects</h2>
            <div className="space-y-4">
              {data.projects.map(proj => (
                <div key={proj.id}>
                  <h3 className="font-semibold text-gray-800 mb-1">{proj.title}</h3>
                  <p className="text-xs font-medium text-gray-500 mb-1">{proj.technologies}</p>
                  <p className="text-sm text-gray-600">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
