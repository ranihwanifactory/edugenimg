import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-yellow-200 py-4 px-6 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-2xl shadow-inner">
            🍌
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight font-display">EduGen AI</h1>
            <p className="text-xs text-slate-500 font-semibold tracking-wide uppercase">Powered by Nano Banana</p>
          </div>
        </div>
      </div>
    </header>
  );
};