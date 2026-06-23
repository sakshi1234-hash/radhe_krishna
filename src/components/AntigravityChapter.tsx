import { useRef } from 'react';
import ImageSequence from './ImageSequence';
import { usePhaseTracker } from '@/hooks/usePhaseTracker';

export default function AntigravityChapter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { phase, scrollProgress } = usePhaseTracker(containerRef);

  return (
    <div ref={containerRef} className="relative h-[800vh] bg-black">
      {/* Fixed canvas — pinned while user scrolls */}
      <div className="fixed inset-0 z-0">
        <ImageSequence progress={scrollProgress} />
      </div>

      {/* Gradient Overlay for text readability */}
      <div className="fixed inset-0 z-10 pointer-events-none bg-gradient-to-b from-black/60 via-transparent to-black/90" />

      {/* HUD overlay & Typography */}
      <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-8 md:p-16">
        <header className="flex justify-between items-start w-full">
          <div className="text-white">
            <h1 className="text-3xl md:text-5xl font-light tracking-tight">Radhe Krishna</h1>
            <p className="text-white/60 text-sm tracking-widest uppercase mt-2">The Eternal Love</p>
          </div>
          <div className="text-right text-white/40 font-mono text-xs hidden md:block">
            <div>FRAME: {Math.min(240, Math.floor(scrollProgress * 240)).toString().padStart(3, '0')}</div>
            <div>SCROLL: {(scrollProgress * 100).toFixed(1)}%</div>
          </div>
        </header>

        <div className="max-w-3xl text-white">
          <div className="overflow-hidden mb-6">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tighter mix-blend-difference italic text-white/90">
              {phase === 'ascension' && '*Radha splashes water toward Krishna with her foot.*'}
              {phase === 'flight' && '"Look, now you\'re wetter than I am!"'}
              {phase === 'ascendance' && '"That\'s because the rain likes me more."'}
            </h2>
          </div>
          <p className="text-white/70 text-lg md:text-xl max-w-xl font-light leading-relaxed mb-8">
              {phase === 'ascension' && ' '}
              {phase === 'flight' && '— Radha (teasing)'}
              {phase === 'ascendance' && '— Krishna (laughing)'}
          </p>
          
          <div className="w-full max-w-sm h-1 bg-white/20 mt-8 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white transition-all duration-75 ease-linear rounded-full"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Transparent scroll area */}
      <div className="relative h-full w-full pointer-events-none" />
    </div>
  );
}
