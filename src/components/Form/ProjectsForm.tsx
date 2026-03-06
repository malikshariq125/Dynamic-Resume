import React from 'react';
import { Project } from '../../types';
import { Plus, Trash2 } from 'lucide-react';

interface Props {
  data: Project[];
  onChange: (data: Project[]) => void;
}

export const ProjectsForm: React.FC<Props> = ({ data, onChange }) => {
  const handleAdd = () => {
    onChange([...data, { id: crypto.randomUUID(), title: '', technologies: '', description: '' }]);
  };

  const handleRemove = (id: string) => {
    onChange(data.filter(item => item.id !== id));
  };

  const handleChange = (id: string, field: keyof Project, value: string) => {
    onChange(data.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  return (
    <div className="space-y-6">
      {data.map((proj, index) => (
        <div key={proj.id} className="relative p-5 bg-gray-50 border border-gray-200 rounded-xl group">
          <button
            type="button"
            onClick={() => handleRemove(proj.id)}
            className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
            title="Remove Project"
          >
            <Trash2 className="w-5 h-5" />
          </button>
          
          <h4 className="text-sm font-semibold text-gray-700 mb-4">Project #{index + 1}</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Project Title *</label>
              <input
                type="text"
                value={proj.title}
                onChange={(e) => handleChange(proj.id, 'title', e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="e.g. E-commerce Website"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Technologies Used *</label>
              <input
                type="text"
                value={proj.technologies}
                onChange={(e) => handleChange(proj.id, 'technologies', e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="e.g. React, Node.js, MongoDB"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Project Description *</label>
              <textarea
                value={proj.description}
                onChange={(e) => handleChange(proj.id, 'description', e.target.value)}
                required
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm resize-y"
                placeholder="Describe the project, your role, and the outcome..."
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
        <Plus className="w-4 h-4" /> Add Project
      </button>
    </div>
  );
};
