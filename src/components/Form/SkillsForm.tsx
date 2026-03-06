import React, { useState } from 'react';
import { Skill } from '../../types';
import { Plus, X } from 'lucide-react';

interface Props {
  data: Skill[];
  onChange: (data: Skill[]) => void;
}

export const SkillsForm: React.FC<Props> = ({ data, onChange }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (inputValue.trim()) {
      onChange([...data, { id: crypto.randomUUID(), name: inputValue.trim() }]);
      setInputValue('');
    }
  };

  const handleRemove = (id: string) => {
    onChange(data.filter(item => item.id !== id));
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Add Skills (Technical, Soft Skills, etc.) *
      </label>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {data.map((skill) => (
          <div key={skill.id} className="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium border border-blue-200">
            {skill.name}
            <button
              type="button"
              onClick={() => handleRemove(skill.id)}
              className="text-blue-400 hover:text-blue-800 focus:outline-none ml-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAdd();
            }
          }}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
          placeholder="e.g. React, Communication, Python..."
        />
        <button
          type="button"
          onClick={() => handleAdd()}
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 focus:ring-2 focus:ring-blue-500 font-medium flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-2">Press Enter to add a skill quickly.</p>
    </div>
  );
};
