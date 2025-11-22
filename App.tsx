import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { StyleSelector } from './components/StyleSelector';
import { ImageResult } from './components/ImageResult';
import { generateEducationalImage } from './services/geminiService';
import { ImageStyle, GeneratedImage, GenerationState } from './types';
import { SUGGESTED_PROMPTS } from './constants';

const App: React.FC = () => {
  const [style, setStyle] = useState<string>(ImageStyle.CARTOON);
  const [state, setState] = useState<GenerationState>({
    isLoading: false,
    error: null,
    currentImage: null
  });

  // Avoid infinite loop pitfalls by using useCallback appropriately or handling events directly.
  // Here, handleGenerate is triggered by user interaction (form submit), so loops are unlikely.
  const handleGenerate = async (prompt: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const imageUrl = await generateEducationalImage(prompt, style);
      
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        prompt,
        style,
        imageUrl,
        timestamp: Date.now()
      };

      setState({
        isLoading: false,
        error: null,
        currentImage: newImage
      });
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || "Something went wrong while creating your image."
      }));
    }
  };

  return (
    <div className="min-h-screen bg-yellow-50 pb-20">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Controls */}
          <div className="lg:col-span-5 space-y-6">
            <section>
              <div className="bg-blue-600 text-white p-4 rounded-2xl shadow-md mb-6 relative overflow-hidden">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500 rounded-full opacity-50 blur-xl"></div>
                <h2 className="text-xl font-display font-bold relative z-10">Welcome, Student! 🎓</h2>
                <p className="text-blue-100 text-sm mt-1 relative z-10">
                  Turn your ideas into amazing images. Describe what you want to see, pick a style, and watch the magic happen!
                </p>
              </div>

              <PromptInput 
                onSubmit={handleGenerate} 
                isLoading={state.isLoading} 
              />
              
              <StyleSelector 
                selectedStyle={style} 
                onSelect={setStyle} 
              />
            </section>
          </div>

          {/* Right Column: Output */}
          <div className="lg:col-span-7">
            <h2 className="text-lg font-bold text-slate-700 mb-4 font-display flex items-center gap-2">
              <span>🎨</span> Your Canvas
            </h2>
            
            {state.error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-4 flex items-start gap-3">
                <span className="text-xl">⚠️</span>
                <div>
                  <p className="font-bold text-sm">Oops! We hit a snag.</p>
                  <p className="text-sm">{state.error}</p>
                </div>
              </div>
            )}

            <ImageResult 
              data={state.currentImage} 
              isLoading={state.isLoading} 
            />

            <div className="mt-8 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
               <h3 className="font-bold text-slate-800 mb-2">Did you know?</h3>
               <p className="text-sm text-slate-600">
                 You can use this tool to visualize scenes from your history books, create diagrams for your science projects, or just make fun art for your presentations. The "Nano Banana" AI is designed to be fast and efficient!
               </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;