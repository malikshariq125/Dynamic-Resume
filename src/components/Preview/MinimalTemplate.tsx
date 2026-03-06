import React from 'react';
import { ResumeData } from '../../types';

interface Props {
  data: ResumeData;
}

export const MinimalTemplate: React.FC<Props> = ({ data }) => {
  return (
    <div className="w-full h-full bg-white text-gray-900 font-serif p-10 max-w-[800px] mx-auto shadow-sm" style={{ minHeight: '1056px' }}>
      <header className="text-center mb-10 border-b border-gray-300 pb-6">
        <h1 className="text-4xl font-bold mb-2 tracking-tight">{data.personalInfo.fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>• {data.personalInfo.phone}</span>}
          {data.personalInfo.address && <span>• {data.personalInfo.address}</span>}
          {data.personalInfo.linkedin && <span>• {data.personalInfo.linkedin}</span>}
        </div>
      </header>

      {data.summary && (
        <section className="mb-8">
          <h2 className="text-lg font-bold uppercase tracking-widest border-b border-gray-200 pb-2 mb-4">Professional Summary</h2>
          <p className="text-sm leading-relaxed text-gray-700">{data.summary}</p>
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold uppercase tracking-widest border-b border-gray-200 pb-2 mb-4">Experience</h2>
          <div className="space-y-6">
            {data.experience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-gray-900">{exp.jobTitle}</h3>
                  <span className="text-sm text-gray-500 italic">{exp.duration}</span>
                </div>
                <p className="text-sm font-medium text-gray-800 mb-2">{exp.company}</p>
                <p className="text-sm text-gray-700 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold uppercase tracking-widest border-b border-gray-200 pb-2 mb-4">Education</h2>
          <div className="space-y-4">
            {data.education.map(edu => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                  <p className="text-sm text-gray-800">{edu.institute}</p>
                  <p className="text-sm text-gray-600">{edu.grade}</p>
                </div>
                <span className="text-sm text-gray-500 italic">{edu.year}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.skills.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold uppercase tracking-widest border-b border-gray-200 pb-2 mb-4">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map(s => (
              <span key={s.id} className="text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                {s.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold uppercase tracking-widest border-b border-gray-200 pb-2 mb-4">Projects</h2>
          <div className="space-y-4">
            {data.projects.map(proj => (
              <div key={proj.id}>
                <h3 className="font-bold text-gray-900 mb-1">{proj.title}</h3>
                <p className="text-xs font-medium text-gray-600 mb-2">{proj.technologies}</p>
                <p className="text-sm text-gray-700 leading-relaxed">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.certifications.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold uppercase tracking-widest border-b border-gray-200 pb-2 mb-4">Certifications</h2>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
            {data.certifications.map(cert => (
              <li key={cert.id}>{cert.name}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};
