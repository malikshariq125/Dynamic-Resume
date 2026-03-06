import React from 'react';
import { ResumeData } from '../../types';

interface Props {
  data: ResumeData;
  color?: string;
}

export const ElegantTemplate: React.FC<Props> = ({ data, color = '#0f172a' }) => {
  return (
    <div className="w-full h-full bg-slate-50 text-slate-900 font-serif shadow-sm" style={{ minHeight: '1056px' }}>
      <header className="bg-white p-10 border-b border-slate-200 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2" style={{ backgroundColor: color }}></div>
        <h1 className="text-5xl font-light tracking-wide mb-4 text-slate-800" style={{ color }}>{data.personalInfo.fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-600 font-sans tracking-wide uppercase">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.address && <span>{data.personalInfo.address}</span>}
          {data.personalInfo.linkedin && <span>{data.personalInfo.linkedin}</span>}
        </div>
      </header>

      <div className="p-10 grid grid-cols-12 gap-10">
        <div className="col-span-4 space-y-10">
          {data.personalInfo.profilePhoto && (
            <div className="flex justify-center mb-6">
              <img
                src={data.personalInfo.profilePhoto}
                alt="Profile"
                className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-md"
              />
            </div>
          )}

          {data.summary && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4 pb-2 border-b border-slate-200">Profile</h2>
              <p className="text-sm leading-relaxed text-slate-700 font-sans">{data.summary}</p>
            </section>
          )}

          {data.skills.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4 pb-2 border-b border-slate-200">Expertise</h2>
              <ul className="space-y-2 text-sm font-sans text-slate-700">
                {data.skills.map(s => (
                  <li key={s.id} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }}></span>
                    {s.name}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {data.certifications.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4 pb-2 border-b border-slate-200">Certifications</h2>
              <ul className="space-y-3 text-sm font-sans text-slate-700">
                {data.certifications.map(cert => (
                  <li key={cert.id} className="leading-tight">{cert.name}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="col-span-8 space-y-10">
          {data.experience.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6 pb-2 border-b border-slate-200">Professional Experience</h2>
              <div className="space-y-8">
                {data.experience.map(exp => (
                  <div key={exp.id}>
                    <h3 className="text-xl font-medium text-slate-800 mb-1" style={{ color }}>{exp.jobTitle}</h3>
                    <div className="flex justify-between items-center mb-3 font-sans text-sm">
                      <span className="font-semibold text-slate-600 uppercase tracking-wide">{exp.company}</span>
                      <span className="text-slate-500">{exp.duration}</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed font-sans">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.education.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6 pb-2 border-b border-slate-200">Education</h2>
              <div className="space-y-6">
                {data.education.map(edu => (
                  <div key={edu.id}>
                    <h3 className="text-lg font-medium text-slate-800 mb-1" style={{ color }}>{edu.degree}</h3>
                    <div className="flex justify-between items-center mb-1 font-sans text-sm">
                      <span className="font-semibold text-slate-600">{edu.institute}</span>
                      <span className="text-slate-500">{edu.year}</span>
                    </div>
                    <p className="text-sm text-slate-500 font-sans">{edu.grade}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.projects.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6 pb-2 border-b border-slate-200">Projects</h2>
              <div className="space-y-6">
                {data.projects.map(proj => (
                  <div key={proj.id}>
                    <h3 className="text-lg font-medium text-slate-800 mb-1" style={{ color }}>{proj.title}</h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 font-sans">{proj.technologies}</p>
                    <p className="text-sm text-slate-700 leading-relaxed font-sans">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
