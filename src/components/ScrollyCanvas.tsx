"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "framer-motion";
import Overlay from "./Overlay";

const FRAME_COUNT = 75; // frames 0 to 74

// Function to format '00' to '74'
const getFrameNumber = (index: number) => {
  return index.toString().padStart(2, "0");
};

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Load all images on mount
  useEffect(() => {
    const preloadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        img.src = `/sequence/frame_${getFrameNumber(i)}_delay-0.066s.png`;
        await new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve; // Continue on error to prevent freezing
        });
        loadedImages.push(img);
      }
      setImages(loadedImages);
      setImagesLoaded(true);
    };

    preloadImages();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map scroll progress (0 to 1) to image index (0 to 74)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    if (!imagesLoaded || !canvasRef.current) return;

    const renderCanvas = (index: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;

      const img = images[Math.round(index)];
      if (!img) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      // Object-fit: cover logic
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    // Initial render
    renderCanvas(0);

    // Subscribe to framer motion changes
    const unsubscribe = frameIndex.on("change", (latest) => {
      renderCanvas(latest);
    });

    // Handle resize
    const handleResize = () => renderCanvas(frameIndex.get());
    window.addEventListener("resize", handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
  }, [imagesLoaded, images, frameIndex]);

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Only show canvas when images are loaded, could use a loader here */}
        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center text-white/50">
            Loading Cinematic Experience...
          </div>
        )}
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${imagesLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        <Overlay scrollProgress={scrollYProgress} />
      </div>
    </section>
  );
}
