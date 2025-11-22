import React, { useState } from 'react';
import { SUGGESTED_PROMPTS } from '../constants';

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  isLoading: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ onSubmit, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSubmit(input.trim());
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 mb-6">
      <form onSubmit={handleSubmit} className="relative">
        <label htmlFor="prompt" className="block text-lg font-bold text-slate-800 mb-2 font-display">
          What do you want to learn about today?
        </label>
        <div className="relative">
          <textarea
            id="prompt"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="E.g., A volcano erupting with labeled parts..."
            className="w-full p-4 pr-32 h-32 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100 outline-none resize-none text-lg transition-all text-slate-700"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute bottom-4 right-4 bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-bold py-2 px-6 rounded-lg shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            {isLoading ? (
              <span className="animate-spin">⏳</span>
            ) : (
              <span>✨ Create</span>
            )}
          </button>
        </div>
      </form>

      <div className="mt-4">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Try these suggestions:</p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_PROMPTS.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              disabled={isLoading}
              className="bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-slate-600 hover:text-blue-700 px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};