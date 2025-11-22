import React from 'react';
import { STYLE_OPTIONS } from '../constants';
import { ImageStyle } from '../types';

interface StyleSelectorProps {
  selectedStyle: string;
  onSelect: (style: string) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelect }) => {
  return (
    <div className="mb-6">
      <label className="block text-sm font-bold text-slate-700 mb-3">Choose an Art Style</label>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {STYLE_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => onSelect(option.value)}
            className={`
              relative flex flex-col items-start p-3 rounded-xl transition-all duration-200 border-2 text-left
              ${selectedStyle === option.value 
                ? 'border-yellow-400 bg-yellow-50 ring-2 ring-yellow-200 shadow-md scale-[1.02]' 
                : 'border-slate-100 bg-white hover:border-yellow-200 hover:shadow-sm'
              }
            `}
          >
            <span className="text-xl mb-1">{option.label.split(' ')[0]}</span>
            <span className="font-bold text-slate-800 text-sm">{option.value}</span>
            <span className="text-xs text-slate-500 mt-1 leading-tight">{option.description}</span>
            
            {selectedStyle === option.value && (
              <div className="absolute top-2 right-2 text-yellow-500">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};