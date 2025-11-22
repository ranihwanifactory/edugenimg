import React from 'react';
import { GeneratedImage } from '../types';

interface ImageResultProps {
  data: GeneratedImage | null;
  isLoading: boolean;
}

export const ImageResult: React.FC<ImageResultProps> = ({ data, isLoading }) => {
  if (isLoading) {
    return (
      <div className="w-full aspect-square max-h-[500px] bg-white rounded-2xl border-2 border-dashed border-yellow-300 flex flex-col items-center justify-center p-8 animate-pulse">
        <div className="w-20 h-20 mb-4 text-6xl animate-bounce">
          🍌
        </div>
        <h3 className="text-xl font-bold text-slate-700">Creating your masterpiece...</h3>
        <p className="text-slate-500 mt-2">Mixing colors and ideas</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="w-full aspect-[4/3] max-h-[400px] bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-8 text-slate-400">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mb-2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
        <p>Your generated image will appear here</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 animate-fade-in">
      <div className="relative group overflow-hidden rounded-xl bg-slate-100">
        <img 
          src={data.imageUrl} 
          alt={data.prompt} 
          className="w-full h-auto object-contain max-h-[600px] mx-auto"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none" />
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-yellow-600 uppercase tracking-wider mb-1">{data.style}</p>
          <p className="text-slate-800 font-medium line-clamp-1" title={data.prompt}>{data.prompt}</p>
        </div>
        <a 
          href={data.imageUrl} 
          download={`edugen-${data.id}.png`}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold transition-colors text-sm shadow-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path d="M10.75 2.75a.75.75 0 00-1.5 0v8.614L6.295 8.235a.75.75 0 10-1.09 1.03l4.25 4.5a.75.75 0 001.09 0l4.25-4.5a.75.75 0 00-1.09-1.03l-2.955 3.129V2.75z" />
            <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
          </svg>
          Download
        </a>
      </div>
    </div>
  );
};