import React from 'react';
import { TemplateId } from '../types';

interface Props {
  selectedTemplate: TemplateId;
  onSelect: (id: TemplateId) => void;
}

const templates: { id: TemplateId; name: string; description: string; color: string }[] = [
  { id: 'modern', name: 'Modern Professional', description: 'Sidebar layout with a bold accent color.', color: 'bg-blue-600' },
  { id: 'minimal', name: 'Minimal Clean', description: 'Single-column layout focusing on typography.', color: 'bg-gray-800' },
  { id: 'creative', name: 'Creative Accent', description: 'Dynamic layout with strong visual hierarchy.', color: 'bg-rose-500' },
  { id: 'corporate', name: 'Corporate Classic', description: 'Traditional layout suitable for formal industries.', color: 'bg-slate-700' },
  { id: 'elegant', name: 'Elegant Two-Column', description: 'Sophisticated serif typography with split content.', color: 'bg-indigo-900' },
];

export const TemplateSelector: React.FC<Props> = ({ selectedTemplate, onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {templates.map(t => (
        <button
          key={t.id}
          onClick={() => onSelect(t.id)}
          className={`relative flex flex-col items-start p-6 rounded-2xl border-2 transition-all duration-200 text-left ${
            selectedTemplate === t.id
              ? 'border-blue-600 bg-blue-50 shadow-md scale-[1.02]'
              : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between w-full mb-4">
            <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-bold shadow-sm`}>
              {t.name.charAt(0)}
            </div>
            {selectedTemplate === t.id && (
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">{t.name}</h3>
          <p className="text-sm text-gray-500">{t.description}</p>
        </button>
      ))}
    </div>
  );
};
