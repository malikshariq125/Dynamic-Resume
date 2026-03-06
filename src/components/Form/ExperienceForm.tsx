import React from 'react';
import { Experience } from '../../types';
import { Plus, Trash2 } from 'lucide-react';

interface Props {
  data: Experience[];
  onChange: (data: Experience[]) => void;
}

export const ExperienceForm: React.FC<Props> = ({ data, onChange }) => {
  const handleAdd = () => {
    onChange([...data, { id: crypto.randomUUID(), company: '', jobTitle: '', duration: '', description: '' }]);
  };

  const handleRemove = (id: string) => {
    onChange(data.filter(item => item.id !== id));
  };

  const handleChange = (id: string, field: keyof Experience, value: string) => {
    onChange(data.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  return (
    <div className="space-y-6">
      {data.map((exp, index) => (
        <div key={exp.id} className="relative p-5 bg-gray-50 border border-gray-200 rounded-xl group">
          <button
            type="button"
            onClick={() => handleRemove(exp.id)}
            className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
            title="Remove Experience"
          >
            <Trash2 className="w-5 h-5" />
          </button>
          
          <h4 className="text-sm font-semibold text-gray-700 mb-4">Experience #{index + 1}</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Company Name *</label>
              <input
                type="text"
                value={exp.company}
                onChange={(e) => handleChange(exp.id, 'company', e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="e.g. Google"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Job Title *</label>
              <input
                type="text"
                value={exp.jobTitle}
                onChange={(e) => handleChange(exp.id, 'jobTitle', e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="e.g. Software Engineer"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Duration *</label>
              <input
                type="text"
                value={exp.duration}
                onChange={(e) => handleChange(exp.id, 'duration', e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="e.g. Jan 2020 - Present"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Responsibilities / Description *</label>
              <textarea
                value={exp.description}
                onChange={(e) => handleChange(exp.id, 'description', e.target.value)}
                required
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm resize-y"
                placeholder="Describe your key achievements and responsibilities..."
              />
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={handleAdd}
        className="flex items-center justify-center w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors font-medium text-sm gap-2"
      >
        <Plus className="w-4 h-4" /> Add Experience
      </button>
    </div>
  );
};
