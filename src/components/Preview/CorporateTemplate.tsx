import React from 'react';
import { ResumeData } from '../../types';

interface Props {
  data: ResumeData;
}

export const CorporateTemplate: React.FC<Props> = ({ data }) => {
  return (
    <div className="w-full h-full bg-white text-gray-900 font-sans p-10 max-w-[800px] mx-auto shadow-sm" style={{ minHeight: '1056px' }}>
      <header className="mb-8 flex justify-between items-end border-b-2 border-gray-800 pb-4">
        <div>
          <h1 className="text-4xl font-bold uppercase tracking-wider mb-2 text-gray-900">{data.personalInfo.fullName || 'Your Name'}</h1>
          {data.summary && <p className="text-sm text-gray-600 max-w-xl">{data.summary}</p>}
        </div>
        <div className="text-right text-xs text-gray-600 space-y-1">
          {data.personalInfo.email && <p>{data.personalInfo.email}</p>}
          {data.personalInfo.phone && <p>{data.personalInfo.phone}</p>}
          {data.personalInfo.address && <p>{data.personalInfo.address}</p>}
          {data.personalInfo.linkedin && <p>{data.personalInfo.linkedin}</p>}
        </div>
      </header>

      {data.experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-800 border-b border-gray-300 pb-1 mb-4">Professional Experience</h2>
          <div className="space-y-5">
            {data.experience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-gray-900 text-base">{exp.jobTitle}</h3>
                  <span className="text-sm font-medium text-gray-700">{exp.duration}</span>
                </div>
                <p className="text-sm font-semibold text-gray-700 mb-2">{exp.company}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-800 border-b border-gray-300 pb-1 mb-4">Education</h2>
          <div className="space-y-4">
            {data.education.map(edu => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                  <p className="text-sm text-gray-700">{edu.institute}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-gray-700 block">{edu.year}</span>
                  <span className="text-sm text-gray-500">{edu.grade}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-2 gap-8">
        {data.skills.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-800 border-b border-gray-300 pb-1 mb-4">Core Competencies</h2>
            <ul className="list-disc list-inside text-sm text-gray-700 grid grid-cols-2 gap-1">
              {data.skills.map(s => (
                <li key={s.id}>{s.name}</li>
              ))}
            </ul>
          </section>
        )}

        {data.certifications.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-800 border-b border-gray-300 pb-1 mb-4">Certifications</h2>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {data.certifications.map(cert => (
                <li key={cert.id}>{cert.name}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {data.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-800 border-b border-gray-300 pb-1 mb-4">Key Projects</h2>
          <div className="space-y-4">
            {data.projects.map(proj => (
              <div key={proj.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-gray-900">{proj.title}</h3>
                  <span className="text-xs font-medium text-gray-500">{proj.technologies}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
