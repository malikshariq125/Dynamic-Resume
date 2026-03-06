import React from 'react';
import { ResumeData } from '../../types';

interface Props {
  data: ResumeData;
  color?: string;
}

export const CreativeTemplate: React.FC<Props> = ({ data, color = '#f43f5e' }) => {
  return (
    <div className="w-full h-full bg-white text-gray-800 font-sans shadow-sm relative overflow-hidden" style={{ minHeight: '1056px' }}>
      {/* Accent Header */}
      <div className="absolute top-0 left-0 w-full h-32" style={{ backgroundColor: color, opacity: 0.1 }}></div>
      
      <div className="p-10 relative z-10">
        <header className="flex items-center gap-8 mb-12">
          {data.personalInfo.profilePhoto && (
            <img
              src={data.personalInfo.profilePhoto}
              alt="Profile"
              className="w-32 h-32 rounded-2xl object-cover shadow-lg"
              style={{ border: `4px solid ${color}` }}
            />
          )}
          <div>
            <h1 className="text-5xl font-black mb-2 tracking-tighter" style={{ color }}>
              {data.personalInfo.fullName || 'Your Name'}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm font-medium text-gray-600 mt-4">
              {data.personalInfo.email && <span className="flex items-center gap-1">✉ {data.personalInfo.email}</span>}
              {data.personalInfo.phone && <span className="flex items-center gap-1">☎ {data.personalInfo.phone}</span>}
              {data.personalInfo.address && <span className="flex items-center gap-1">⌂ {data.personalInfo.address}</span>}
              {data.personalInfo.linkedin && <span className="flex items-center gap-1">🔗 {data.personalInfo.linkedin}</span>}
            </div>
          </div>
        </header>

        <div className="grid grid-cols-3 gap-10">
          {/* Left Column */}
          <div className="col-span-2 space-y-10">
            {data.summary && (
              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-1 rounded-full" style={{ backgroundColor: color }}></span>
                  Profile
                </h2>
                <p className="text-gray-700 leading-relaxed">{data.summary}</p>
              </section>
            )}

            {data.experience.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-1 rounded-full" style={{ backgroundColor: color }}></span>
                  Experience
                </h2>
                <div className="space-y-8">
                  {data.experience.map(exp => (
                    <div key={exp.id} className="relative pl-6 border-l-2" style={{ borderColor: `${color}40` }}>
                      <div className="absolute w-3 h-3 rounded-full -left-[7px] top-1.5" style={{ backgroundColor: color }}></div>
                      <h3 className="text-xl font-bold text-gray-900">{exp.jobTitle}</h3>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold" style={{ color }}>{exp.company}</span>
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{exp.duration}</span>
                      </div>
                      <p className="text-gray-700">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {data.projects.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-1 rounded-full" style={{ backgroundColor: color }}></span>
                  Projects
                </h2>
                <div className="grid grid-cols-1 gap-6">
                  {data.projects.map(proj => (
                    <div key={proj.id} className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{proj.title}</h3>
                      <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color }}>{proj.technologies}</p>
                      <p className="text-sm text-gray-700">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-10">
            {data.skills.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-1 rounded-full" style={{ backgroundColor: color }}></span>
                  Skills
                </h2>
                <div className="flex flex-col gap-3">
                  {data.skills.map(s => (
                    <div key={s.id} className="bg-gray-100 px-4 py-2 rounded-lg text-sm font-semibold text-gray-800 border-l-4" style={{ borderLeftColor: color }}>
                      {s.name}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {data.education.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-1 rounded-full" style={{ backgroundColor: color }}></span>
                  Education
                </h2>
                <div className="space-y-6">
                  {data.education.map(edu => (
                    <div key={edu.id}>
                      <h3 className="font-bold text-gray-900 leading-tight mb-1">{edu.degree}</h3>
                      <p className="text-sm font-medium text-gray-700 mb-1">{edu.institute}</p>
                      <p className="text-xs text-gray-500 mb-1">{edu.year}</p>
                      <p className="text-sm font-semibold" style={{ color }}>{edu.grade}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {data.certifications.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-1 rounded-full" style={{ backgroundColor: color }}></span>
                  Awards
                </h2>
                <ul className="space-y-3">
                  {data.certifications.map(cert => (
                    <li key={cert.id} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="mt-1" style={{ color }}>★</span>
                      <span>{cert.name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
