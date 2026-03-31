"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  scrollProgress: MotionValue<number>;
}

export default function Overlay({ scrollProgress }: OverlayProps) {
  // Section 1: 0% scroll (starts fading out at 20%)
  const opacity1 = useTransform(scrollProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y1 = useTransform(scrollProgress, [0, 0.2], [0, -50]);

  // Section 2: 30% scroll (fades in at 20%, max at 30%, out at 40%)
  const opacity2 = useTransform(scrollProgress, [0.2, 0.3, 0.4], [0, 1, 0]);
  const y2 = useTransform(scrollProgress, [0.2, 0.4], [50, -50]);

  // Section 3: 60% scroll (fades in at 50%, max at 60%, out at 80%)
  const opacity3 = useTransform(scrollProgress, [0.4, 0.6, 0.8], [0, 1, 0]);
  const y3 = useTransform(scrollProgress, [0.4, 0.8], [50, -50]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center p-8">
      
      {/* Section 1 */}
      <motion.div 
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-x-0 top-[40%] text-center"
      >
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white drop-shadow-lg">
          PRATIK JOSHI.
        </h1>
        <p className="mt-4 text-xl md:text-3xl font-light text-white/80 tracking-wide drop-shadow-md">
          Senior iOS Software Engineer.
        </p>
      </motion.div>

      {/* Section 2 */}
      <motion.div 
        style={{ opacity: opacity2, y: y2 }}
        className="absolute left-[10%] top-[45%] max-w-lg"
      >
        <h2 className="text-4xl md:text-6xl font-semibold text-white tracking-tight drop-shadow-lg leading-tight">
          7+ Years.<br />40+ Apps.
        </h2>
        <p className="mt-4 text-lg md:text-xl font-light text-white/80">
          Specializing in Swift, SwiftUI, and Concurrency.
        </p>
      </motion.div>

      {/* Section 3 */}
      <motion.div 
        style={{ opacity: opacity3, y: y3 }}
        className="absolute right-[10%] top-[45%] max-w-lg text-right"
      >
        <h2 className="text-4xl md:text-6xl font-semibold text-white tracking-tight drop-shadow-lg leading-tight">
          Building scalable,<br />real-time iOS<br />experiences.
        </h2>
      </motion.div>

    </div>
  );
}
