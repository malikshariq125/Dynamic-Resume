import React from 'react';
import { Education } from '../../types';
import { Plus, Trash2 } from 'lucide-react';

interface Props {
  data: Education[];
  onChange: (data: Education[]) => void;
}

export const EducationForm: React.FC<Props> = ({ data, onChange }) => {
  const handleAdd = () => {
    onChange([...data, { id: crypto.randomUUID(), degree: '', institute: '', year: '', grade: '' }]);
  };

  const handleRemove = (id: string) => {
    onChange(data.filter(item => item.id !== id));
  };

  const handleChange = (id: string, field: keyof Education, value: string) => {
    onChange(data.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  return (
    <div className="space-y-6">
      {data.map((edu, index) => (
        <div key={edu.id} className="relative p-5 bg-gray-50 border border-gray-200 rounded-xl group">
          <button
            type="button"
            onClick={() => handleRemove(edu.id)}
            className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
            title="Remove Education"
          >
            <Trash2 className="w-5 h-5" />
          </button>
          
          <h4 className="text-sm font-semibold text-gray-700 mb-4">Education #{index + 1}</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Degree / Qualification *</label>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => handleChange(edu.id, 'degree', e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="e.g. B.S. in Computer Science"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Institute Name *</label>
              <input
                type="text"
                value={edu.institute}
                onChange={(e) => handleChange(edu.id, 'institute', e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="e.g. Stanford University"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Year of Completion *</label>
              <input
                type="text"
                value={edu.year}
                onChange={(e) => handleChange(edu.id, 'year', e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="e.g. 2018 - 2022"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Grade / Percentage *</label>
              <input
                type="text"
                value={edu.grade}
                onChange={(e) => handleChange(edu.id, 'grade', e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="e.g. 3.8 GPA"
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
        <Plus className="w-4 h-4" /> Add Education
      </button>
    </div>
  );
};
