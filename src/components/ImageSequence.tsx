import { useEffect, useRef, useState } from 'react';

interface Props {
  progress: number;
}

const frameCount = 240;

export default function ImageSequence({ progress }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  // Preload images
  useEffect(() => {
    const images: HTMLImageElement[] = [];
    let loaded = 0;
    
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(3, '0');
      img.src = `/frames/ezgif-frame-${frameNum}.jpg`;
      img.onload = () => {
        loaded++;
        setImagesLoaded(loaded);
      };
      images.push(img);
    }
    imagesRef.current = images;
  }, []);

  // Draw frame
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Need at least the first frame to setup sizes
    if (imagesLoaded === 0) return;

    const frameIndex = Math.min(
      frameCount - 1,
      Math.floor(progress * frameCount)
    );
    
    const img = imagesRef.current[frameIndex] || imagesRef.current[0];
    if (!img || !img.complete) return;

    const render = () => {
      // Set actual size in memory (scaled to account for retina displays)
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      
      ctx.scale(dpr, dpr);

      const hRatio = rect.width / img.width;
      const vRatio = rect.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      
      const centerShift_x = (rect.width - img.width * ratio) / 2;
      const centerShift_y = (rect.height - img.height * ratio) / 2;  
      
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.drawImage(
        img, 
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
    };

    render();

    window.addEventListener('resize', render);
    return () => window.removeEventListener('resize', render);
  }, [progress, imagesLoaded]);

  return (
    <div className="w-full h-full relative bg-black">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {imagesLoaded < frameCount * 0.2 && (
        <div className="absolute inset-0 flex items-center justify-center text-white/50 text-sm tracking-widest uppercase">
          Loading {Math.round((imagesLoaded / frameCount) * 100)}%
        </div>
      )}
    </div>
  );
}
