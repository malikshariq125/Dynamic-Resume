import React from 'react';

interface Props {
  data: string;
  onChange: (data: string) => void;
}

export const SummaryForm: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Career Objective / Professional Summary *
      </label>
      <textarea
        value={data}
        onChange={(e) => onChange(e.target.value)}
        rows={5}
        required
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow resize-y"
        placeholder="Write a brief summary of your professional background, skills, and goals..."
      />
      <div className="text-right text-xs text-gray-500 mt-2">
        {data.length} characters
      </div>
    </div>
  );
};
