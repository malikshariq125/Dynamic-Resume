import React from 'react';
import { X, FileText, FileDown } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
  onDownloadWord: () => void;
  isLinkedInMissing: boolean;
}

export const DownloadModal: React.FC<Props> = ({ isOpen, onClose, onDownloadPdf, onDownloadWord, isLinkedInMissing }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Download Resume</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6">
          {isLinkedInMissing ? (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
              <h3 className="text-amber-800 font-bold mb-1 flex items-center gap-2">
                <span className="text-xl">⚠️</span> Action Required
              </h3>
              <p className="text-amber-700 text-sm">
                LinkedIn profile URL is required before downloading the resume. Please fill it out in the Personal Information section.
              </p>
            </div>
          ) : (
            <p className="text-gray-600 mb-6 text-sm">
              Choose the format you want to download your resume in. PDF is recommended for sharing, while Word is better if you need to edit it later.
            </p>
          )}

          <div className="grid grid-cols-1 gap-4">
            <button
              onClick={onDownloadPdf}
              disabled={isLinkedInMissing}
              className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                isLinkedInMissing 
                  ? 'opacity-50 cursor-not-allowed border-gray-200 bg-gray-50' 
                  : 'border-gray-200 hover:border-red-500 hover:bg-red-50 group'
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isLinkedInMissing ? 'bg-gray-200 text-gray-400' : 'bg-red-100 text-red-600 group-hover:scale-110 transition-transform'}`}>
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className={`font-bold ${isLinkedInMissing ? 'text-gray-500' : 'text-gray-900'}`}>PDF Document</h3>
                <p className="text-xs text-gray-500">Best for sharing and printing (.pdf)</p>
              </div>
            </button>

            <button
              onClick={onDownloadWord}
              disabled={isLinkedInMissing}
              className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                isLinkedInMissing 
                  ? 'opacity-50 cursor-not-allowed border-gray-200 bg-gray-50' 
                  : 'border-gray-200 hover:border-blue-500 hover:bg-blue-50 group'
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isLinkedInMissing ? 'bg-gray-200 text-gray-400' : 'bg-blue-100 text-blue-600 group-hover:scale-110 transition-transform'}`}>
                <FileDown className="w-6 h-6" />
              </div>
              <div>
                <h3 className={`font-bold ${isLinkedInMissing ? 'text-gray-500' : 'text-gray-900'}`}>Word Document</h3>
                <p className="text-xs text-gray-500">Best for editing later (.doc)</p>
              </div>
            </button>
          </div>
        </div>
        
        <div className="bg-gray-50 p-4 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
