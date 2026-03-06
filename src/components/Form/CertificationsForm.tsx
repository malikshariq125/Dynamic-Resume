import React, { useState } from 'react';
import { Certification } from '../../types';
import { Plus, X } from 'lucide-react';

interface Props {
  data: Certification[];
  onChange: (data: Certification[]) => void;
}

export const CertificationsForm: React.FC<Props> = ({ data, onChange }) => {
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
        Add Certifications / Awards (Optional)
      </label>
      
      <div className="flex flex-col gap-2 mb-4">
        {data.map((cert) => (
          <div key={cert.id} className="flex justify-between items-center bg-gray-50 px-4 py-3 rounded-lg border border-gray-200">
            <span className="text-sm font-medium text-gray-800">{cert.name}</span>
            <button
              type="button"
              onClick={() => handleRemove(cert.id)}
              className="text-gray-400 hover:text-red-500 focus:outline-none transition-colors"
            >
              <X className="w-4 h-4" />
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
          placeholder="e.g. AWS Certified Developer"
        />
        <button
          type="button"
          onClick={() => handleAdd()}
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 focus:ring-2 focus:ring-blue-500 font-medium flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add
        </button>
      </div>
    </div>
  );
};
