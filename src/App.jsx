import React, { useState } from 'react';
import { DropZone } from './components/DropZone';
import { Editor } from './components/Editor';
import { Sparkles } from 'lucide-react';

function App() {
  const [items, setItems] = useState([]);
  const [image, setImage] = useState(null);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-pink-500/30">
      
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-violet-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-pink-900/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center">
        
        {/* Header */}
        <header className="mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/50 border border-zinc-800 text-sm text-pink-400 mb-4 animate-in fade-in slide-in-from-top-4 duration-700 delay-100">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Emoji Art</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-200 to-violet-200 tracking-tight animate-in fade-in slide-in-from-top-4 duration-700">
            Emojify Your Photos
          </h1>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto animate-in fade-in slide-in-from-top-4 duration-700 delay-200">
            Upload any image and watch it transform into a stunning mosaic made entirely of emojis. 
          </p>
        </header>

        {/* Main Content */}
        <main className="w-full flex flex-col items-center">
          {!image ? (
            <div className="w-full max-w-2xl animate-in fade-in zoom-in-95 duration-500">
              <DropZone onImageSelect={setImage} />
              
              {/* Examples (Optional, could be added later) */}
              <div className="mt-8 grid grid-cols-3 gap-4 opacity-50">
                {/* Placeholders for visual balance */}
                <div className="h-24 rounded-lg bg-zinc-900/50 border border-zinc-800/50"></div>
                <div className="h-24 rounded-lg bg-zinc-900/50 border border-zinc-800/50"></div>
                <div className="h-24 rounded-lg bg-zinc-900/50 border border-zinc-800/50"></div>
              </div>
            </div>
          ) : (
            <Editor image={image} onReset={() => setImage(null)} />
          )}
        </main>

        <footer className="mt-20 text-zinc-600 text-sm">
          Built with React, Canvas & ✨
        </footer>

      </div>
    </div>
  );
}

export default App;
