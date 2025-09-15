import React, { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';

export function PromptInput({ onGenerate, isGenerating, variant = 'default' }) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating) {
      onGenerate(prompt);
      setPrompt('');
    }
  };

  const isResizable = variant === 'resizable';

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative">
        {isResizable ? (
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your building in detail... (e.g., 'A modern glass office tower with curved corners and LED lighting')"
            className="w-full px-4 py-3 pr-12 bg-surface border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary resize-y min-h-[100px] focus:border-accent focus:outline-none transition-colors duration-200"
            disabled={isGenerating}
            rows={4}
          />
        ) : (
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your building... (e.g., 'Modern glass office tower')"
            className="w-full px-4 py-3 pr-12 bg-surface border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:border-accent focus:outline-none transition-colors duration-200"
            disabled={isGenerating}
          />
        )}
        
        <button
          type="submit"
          disabled={!prompt.trim() || isGenerating}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-md transition-colors duration-200"
        >
          {isGenerating ? (
            <Loader2 className="w-5 h-5 text-white animate-spin" />
          ) : (
            <Wand2 className="w-5 h-5 text-white" />
          )}
        </button>
      </div>
      
      {isGenerating && (
        <div className="mt-3 text-sm text-text-secondary flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          Generating your 3D building model...
        </div>
      )}
    </form>
  );
}